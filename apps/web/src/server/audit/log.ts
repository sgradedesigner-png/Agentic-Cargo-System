export type AuditLogInput = {
  actorUserId?: string;
  entityType: string;
  entityId: string;
  action: string;
  beforeValue?: unknown;
  afterValue?: unknown;
};

export async function writeAuditLog(input: AuditLogInput): Promise<void> {
  console.info("AUDIT_LOG", JSON.stringify(input));
}

