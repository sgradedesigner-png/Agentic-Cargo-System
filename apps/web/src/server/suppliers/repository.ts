import { createHash, randomBytes } from "node:crypto";
import type { QueryResultRow } from "pg";
import type { UserRole } from "@cargo-ai/contracts";
import { query, withTransaction, type Queryable } from "@/server/db/query";

const verificationChecklist = [
  "identity",
  "business_doc",
  "lane_capability",
  "pricing_review",
  "sla_commitment"
] as const;

type VerificationCheckType = (typeof verificationChecklist)[number];
type InvitationStatus = "sent" | "accepted" | "expired" | "revoked";
type Decision = "approve" | "reject" | "suspend" | "activate";
type VerificationUpdateStatus = "passed" | "failed" | "pending";

type SupplierRow = {
  id: string;
  legal_name: string;
  public_name: string;
  registration_number: string | null;
  verification_status: string;
  onboarding_status: string;
  support_email: string | null;
  support_phone: string | null;
  description: string | null;
  verified_badge: boolean;
  launched_at: string | null;
  created_at: string;
};

type InvitationRow = {
  id: string;
  email: string;
  status: InvitationStatus;
  expires_at: string;
  created_at: string;
  supplier_company_id: string | null;
};

type VerificationRow = {
  id: string;
  check_type: VerificationCheckType;
  status: VerificationUpdateStatus;
  notes: string | null;
  reviewed_at: string | null;
};

type ServiceLaneRow = {
  id: string;
  origin_country: "CN" | "KR";
  destination_country: "MN";
  transport_mode: "air" | "surface" | "mixed";
  service_type: "standard" | "express" | "bulk";
  eta_min_days: number;
  eta_max_days: number;
  is_active: boolean;
};

export type AdminSupplierOverview = {
  invitations: InvitationRow[];
  suppliers: Array<
    SupplierRow & {
      pending_verification_count: number;
      service_lane_count: number;
    }
  >;
};

export type SupplierAdminDetail = {
  supplier: SupplierRow;
  invitations: InvitationRow[];
  verifications: VerificationRow[];
  serviceLanes: ServiceLaneRow[];
};

export type SupplierInviteResult = {
  invitationId: string;
  inviteUrl: string;
  email: string;
};

export type SupplierOnboardingView = {
  invitationId: string;
  email: string;
  expiresAt: string;
};

export type SupplierOnboardingInput = {
  token: string;
  legalName: string;
  publicName: string;
  registrationNumber?: string;
  supportEmail: string;
  supportPhone?: string;
  description?: string;
  lanes: Array<{
    originCountry: "CN" | "KR";
    transportMode: "air" | "surface" | "mixed";
    etaMinDays: number;
    etaMaxDays: number;
  }>;
};

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function generateInvitationToken() {
  return randomBytes(24).toString("base64url");
}

async function insertAuditLog(
  executor: Queryable,
  input: {
    actorUserId?: string;
    entityType: string;
    entityId: string;
    action: string;
    beforeValue?: unknown;
    afterValue?: unknown;
  }
) {
  await executor.query(
    `
      insert into audit_logs (actor_user_id, entity_type, entity_id, action, before_value, after_value)
      values ($1, $2, $3, $4, $5::jsonb, $6::jsonb)
    `,
    [
      input.actorUserId ?? null,
      input.entityType,
      input.entityId,
      input.action,
      input.beforeValue ? JSON.stringify(input.beforeValue) : null,
      input.afterValue ? JSON.stringify(input.afterValue) : null
    ]
  );
}

function toStringValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export function parseOnboardingForm(formData: FormData): SupplierOnboardingInput {
  const token = toStringValue(formData.get("token"));
  const legalName = toStringValue(formData.get("legalName"));
  const publicName = toStringValue(formData.get("publicName"));
  const registrationNumber = toStringValue(formData.get("registrationNumber"));
  const supportEmail = toStringValue(formData.get("supportEmail")).toLowerCase();
  const supportPhone = toStringValue(formData.get("supportPhone"));
  const description = toStringValue(formData.get("description"));

  const laneCodes = ["CN", "KR"] as const;
  const lanes = laneCodes
    .filter((code) => formData.get(`lane_${code}`) === "on")
    .map((originCountry) => ({
      originCountry,
      transportMode: (toStringValue(formData.get(`${originCountry}_transportMode`)) || "mixed") as
        | "air"
        | "surface"
        | "mixed",
      etaMinDays: Number(toStringValue(formData.get(`${originCountry}_etaMinDays`))),
      etaMaxDays: Number(toStringValue(formData.get(`${originCountry}_etaMaxDays`)))
    }));

  if (!token || !legalName || !publicName || !supportEmail || lanes.length === 0) {
    throw new Error("Missing required onboarding fields");
  }

  for (const lane of lanes) {
    if (!Number.isFinite(lane.etaMinDays) || !Number.isFinite(lane.etaMaxDays) || lane.etaMinDays <= 0 || lane.etaMaxDays < lane.etaMinDays) {
      throw new Error(`Invalid ETA range for lane ${lane.originCountry}`);
    }
  }

  return {
    token,
    legalName,
    publicName,
    registrationNumber: registrationNumber || undefined,
    supportEmail,
    supportPhone: supportPhone || undefined,
    description: description || undefined,
    lanes
  };
}

export async function getAdminSupplierOverview(): Promise<AdminSupplierOverview> {
  const [invitationsResult, suppliersResult] = await Promise.all([
    query<InvitationRow>(
      `
        select id, email, status, expires_at, created_at, supplier_company_id
        from supplier_invitations
        order by created_at desc
        limit 20
      `
    ),
    query<
      SupplierRow & {
        pending_verification_count: number;
        service_lane_count: number;
      }
    >(
      `
        select
          sc.*,
          coalesce((
            select count(*)
            from supplier_verifications sv
            where sv.supplier_company_id = sc.id
              and sv.status = 'pending'
          ), 0)::int as pending_verification_count,
          coalesce((
            select count(*)
            from service_lanes sl
            where sl.supplier_company_id = sc.id
          ), 0)::int as service_lane_count
        from supplier_companies sc
        order by sc.created_at desc
      `
    )
  ]);

  return {
    invitations: invitationsResult.rows,
    suppliers: suppliersResult.rows
  };
}

export async function createSupplierInvitation(input: {
  email: string;
  invitedByUserId: string;
  appUrl: string;
}): Promise<SupplierInviteResult> {
  const email = input.email.trim().toLowerCase();

  if (!email) {
    throw new Error("Email is required");
  }

  const token = generateInvitationToken();
  const tokenHash = hashToken(token);

  return withTransaction(async (client) => {
    await client.query(
      `
        update supplier_invitations
        set status = 'revoked'
        where lower(email) = lower($1)
          and status = 'sent'
      `,
      [email]
    );

    const invitationResult = await client.query<{ id: string }>(
      `
        insert into supplier_invitations (email, token_hash, status, expires_at)
        values ($1, $2, 'sent', now() + interval '14 days')
        returning id
      `,
      [email, tokenHash]
    );

    const invitationId = invitationResult.rows[0]?.id;

    if (!invitationId) {
      throw new Error("Failed to create supplier invitation");
    }

    await insertAuditLog(client, {
      actorUserId: input.invitedByUserId,
      entityType: "supplier_invitation",
      entityId: invitationId,
      action: "create_invitation",
      afterValue: { email }
    });

    return {
      invitationId,
      email,
      inviteUrl: `${input.appUrl.replace(/\/$/, "")}/supplier/onboarding?token=${token}`
    };
  });
}

export async function getInvitationByToken(token: string): Promise<SupplierOnboardingView | null> {
  const tokenHash = hashToken(token);
  const result = await query<{
    id: string;
    email: string;
    expires_at: string;
  }>(
    `
      select id, email, expires_at
      from supplier_invitations
      where token_hash = $1
        and status = 'sent'
        and expires_at > now()
      limit 1
    `,
    [tokenHash]
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return {
    invitationId: row.id,
    email: row.email,
    expiresAt: row.expires_at
  };
}

export async function completeSupplierOnboarding(input: SupplierOnboardingInput): Promise<{ supplierId: string }> {
  const tokenHash = hashToken(input.token);

  return withTransaction(async (client) => {
    const invitationResult = await client.query<{
      id: string;
      email: string;
      status: InvitationStatus;
      expires_at: string;
    }>(
      `
        select id, email, status, expires_at
        from supplier_invitations
        where token_hash = $1
          and expires_at > now()
        order by created_at desc
        limit 1
        for update
      `,
      [tokenHash]
    );

    const invitation = invitationResult.rows[0];

    if (!invitation || invitation.status !== "sent") {
      throw new Error("Invitation is invalid or expired");
    }

    const existingUserResult = await client.query<
      QueryResultRow & { id: string; role: UserRole; status: string; email: string }
    >(
      `
        select id, role, status, email
        from users
        where lower(email) = lower($1)
        limit 1
      `,
      [invitation.email]
    );

    const existingUser = existingUserResult.rows[0];

    if (existingUser && existingUser.role === "buyer") {
      throw new Error("This email is already reserved for a buyer account");
    }

    const userId =
      existingUser?.id ??
      (
        await client.query<{ id: string }>(
          `
            insert into users (auth_provider_id, email, role, status)
            values ($1, $2, 'supplier_user', 'active')
            returning id
          `,
          [`invite:${invitation.email}`, invitation.email]
        )
      ).rows[0]?.id;

    if (!userId) {
      throw new Error("Failed to create supplier user");
    }

    const supplierResult = await client.query<{ id: string }>(
      `
        insert into supplier_companies (
          legal_name,
          public_name,
          registration_number,
          verification_status,
          onboarding_status,
          country_base,
          description,
          support_email,
          support_phone
        )
        values ($1, $2, $3, 'pending', 'under_review', 'MN', $4, $5, $6)
        returning id
      `,
      [
        input.legalName,
        input.publicName,
        input.registrationNumber ?? null,
        input.description ?? null,
        input.supportEmail,
        input.supportPhone ?? null
      ]
    );

    const supplierId = supplierResult.rows[0]?.id;

    if (!supplierId) {
      throw new Error("Failed to create supplier company");
    }

    await client.query(
      `
        insert into supplier_user_memberships (supplier_company_id, user_id, membership_role, status)
        values ($1, $2, 'owner', 'active')
        on conflict (supplier_company_id, user_id) do nothing
      `,
      [supplierId, userId]
    );

    for (const lane of input.lanes) {
      await client.query(
        `
          insert into service_lanes (
            supplier_company_id,
            origin_country,
            destination_country,
            transport_mode,
            service_type,
            eta_min_days,
            eta_max_days,
            is_active,
            supports_home_delivery,
            supports_warehouse_pickup
          )
          values ($1, $2, 'MN', $3, 'standard', $4, $5, true, true, false)
        `,
        [supplierId, lane.originCountry, lane.transportMode, lane.etaMinDays, lane.etaMaxDays]
      );
    }

    for (const checkType of verificationChecklist) {
      await client.query(
        `
          insert into supplier_verifications (supplier_company_id, check_type, status)
          values ($1, $2, 'pending')
        `,
        [supplierId, checkType]
      );
    }

    await client.query(
      `
        update supplier_invitations
        set supplier_company_id = $1,
            status = 'accepted',
            accepted_at = now()
        where id = $2
          and status = 'sent'
      `,
      [supplierId, invitation.id]
    );

    await insertAuditLog(client, {
      actorUserId: userId,
      entityType: "supplier_company",
      entityId: supplierId,
      action: "supplier_onboarding_submitted",
      afterValue: {
        legalName: input.legalName,
        publicName: input.publicName,
        lanes: input.lanes
      }
    });

    return { supplierId };
  });
}

export async function getSupplierAdminDetail(supplierId: string): Promise<SupplierAdminDetail | null> {
  const [supplierResult, verificationsResult, lanesResult, invitationsResult] = await Promise.all([
    query<SupplierRow>(
      `
        select *
        from supplier_companies
        where id = $1
        limit 1
      `,
      [supplierId]
    ),
    query<VerificationRow>(
      `
        select id, check_type, status, notes, reviewed_at
        from supplier_verifications
        where supplier_company_id = $1
        order by check_type asc
      `,
      [supplierId]
    ),
    query<ServiceLaneRow>(
      `
        select id, origin_country, destination_country, transport_mode, service_type, eta_min_days, eta_max_days, is_active
        from service_lanes
        where supplier_company_id = $1
        order by origin_country asc, service_type asc
      `,
      [supplierId]
    ),
    query<InvitationRow>(
      `
        select id, email, status, expires_at, created_at, supplier_company_id
        from supplier_invitations
        where supplier_company_id = $1
        order by created_at desc
      `,
      [supplierId]
    )
  ]);

  const supplier = supplierResult.rows[0];

  if (!supplier) {
    return null;
  }

  return {
    supplier,
    verifications: verificationsResult.rows,
    serviceLanes: lanesResult.rows,
    invitations: invitationsResult.rows
  };
}

export async function updateSupplierVerification(input: {
  supplierId: string;
  verificationId: string;
  status: VerificationUpdateStatus;
  notes?: string;
  reviewedByUserId: string;
}): Promise<void> {
  await withTransaction(async (client) => {
    const beforeResult = await client.query<VerificationRow>(
      `
        select id, check_type, status, notes, reviewed_at
        from supplier_verifications
        where id = $1
          and supplier_company_id = $2
        limit 1
      `,
      [input.verificationId, input.supplierId]
    );

    const before = beforeResult.rows[0];

    if (!before) {
      throw new Error("Verification item not found");
    }

    await client.query(
      `
        update supplier_verifications
        set status = $1,
            notes = $2,
            reviewed_by = $3,
            reviewed_at = now()
        where id = $4
      `,
      [input.status, input.notes ?? null, input.reviewedByUserId, input.verificationId]
    );

    await insertAuditLog(client, {
      actorUserId: input.reviewedByUserId,
      entityType: "supplier_verification",
      entityId: input.verificationId,
      action: "update_verification",
      beforeValue: before,
      afterValue: {
        status: input.status,
        notes: input.notes ?? null
      }
    });
  });
}

export async function applySupplierDecision(input: {
  supplierId: string;
  decision: Decision;
  actorUserId: string;
}): Promise<void> {
  await withTransaction(async (client) => {
    const supplierResult = await client.query<SupplierRow>(
      `
        select *
        from supplier_companies
        where id = $1
        limit 1
      `,
      [input.supplierId]
    );

    const supplier = supplierResult.rows[0];

    if (!supplier) {
      throw new Error("Supplier not found");
    }

    if (input.decision === "approve") {
      const verificationResult = await client.query<{ pending_count: number; failed_count: number }>(
        `
          select
            count(*) filter (where status = 'pending')::int as pending_count,
            count(*) filter (where status = 'failed')::int as failed_count
          from supplier_verifications
          where supplier_company_id = $1
        `,
        [input.supplierId]
      );

      const verificationSummary = verificationResult.rows[0];

      if (!verificationSummary || verificationSummary.pending_count > 0 || verificationSummary.failed_count > 0) {
        throw new Error("All verification items must pass before approval");
      }
    }

    if (input.decision === "activate" && supplier.verification_status !== "approved") {
      throw new Error("Supplier must be approved before activation");
    }

    const decisionMap: Record<Decision, { onboardingStatus: string; verificationStatus: string; verifiedBadge: boolean }> = {
      approve: {
        onboardingStatus: "approved",
        verificationStatus: "approved",
        verifiedBadge: true
      },
      reject: {
        onboardingStatus: "rejected",
        verificationStatus: "rejected",
        verifiedBadge: false
      },
      suspend: {
        onboardingStatus: "suspended",
        verificationStatus: "suspended",
        verifiedBadge: false
      },
      activate: {
        onboardingStatus: "active",
        verificationStatus: "approved",
        verifiedBadge: true
      }
    };

    const next = decisionMap[input.decision];

    await client.query(
      `
        update supplier_companies
        set onboarding_status = $1,
            verification_status = $2,
            verified_badge = $3,
            launched_at = case when $1 = 'active' then coalesce(launched_at, now()) else launched_at end,
            updated_at = now()
        where id = $4
      `,
      [next.onboardingStatus, next.verificationStatus, next.verifiedBadge, input.supplierId]
    );

    await insertAuditLog(client, {
      actorUserId: input.actorUserId,
      entityType: "supplier_company",
      entityId: input.supplierId,
      action: `supplier_${input.decision}`,
      beforeValue: {
        onboardingStatus: supplier.onboarding_status,
        verificationStatus: supplier.verification_status,
        verifiedBadge: supplier.verified_badge
      },
      afterValue: next
    });
  });
}
