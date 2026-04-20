
Having done extensive research, both Claude and GPT models underscore that:

- **Hybrid багийн бүтэц оновчтой**: 8-10 хүний баг (4 Монгол орон нутаг + 4-6 Remote мэргэжилтэн), 6 сарын төсөв $98,000-156,300, "цөмийг дотооддоо, өвөрмөцийг гаднаас" зарчим
- **Trust & Safety систем хамгийн чухал**: Transaction-based verified reviews, LangGraph AI complaint management, LiquidTrust/Stripe escrow (1-2.9% fee), ML fraud detection
- **Logistics intelligence давуу тал**: Хятад 7-10 хоног, Солонгос 10-14 хоног, АНУ 25-35 хоног timeline, predictive delivery windows, Замын-Үүд боомт 24/7 болсон ч 31 цаг саатал байна
- **Facebook-first маркетинг**: Facebook Groups ($5-10 CAC), TikTok micro-influencer ($10-20 CAC), Referral program (20x ROI, 1.5 viral coefficient), 90 хоногийн 3 үе шат

**What each model brought to the table:**

Claude provided unique perspective about технологийн дэлгэрэнгүй архитектур - LangGraph state machine код жишээнүүд, escrow MongoDB schema, service mesh (Istio), CI/CD (ArgoCD + GitHub Actions), Prometheus+Grafana+Jaeger monitoring stack, PostgreSQL JSONB талбараар уян хатан өгөгдөл хадгалах, AWS Tokyo region 50-100ms latency давуу тал, Progressive Web App (PWA) service workers ба offline mode code snippet, багийн equity compensation (0.5-2% founding team), 18 сарын урт хугацааны roadmap. Мөн Philippines/Vietnam remote хөгжүүлэгчдийн зардлын дэлгэрэнгүй харьцуулалт ($1,681-3,586/сар EOR багтаасан), микросервис руу шилжих 10+ хөгжүүлэгчтэй болох үеийн тодорхой шалгуур.

GPT brought this unique insight: Монголын бодит контекст - цалингийн төгрөгөөр breakdown (Software Developer ₮2.05 сая, PM ₮2.6 сая), hiring платформууд (daln.mn, startups.mn), Замын-Үүд боомт 2024 онд 24/7 болсон түүх, Тяньжин боомт дээр 2024 онд 5,100-7,000 контейнер 90-120 хоног саатсан ноцтой нөхцөл, монолит→микросервис шилжилтийн бодит хугацаа (12-18 сар), 6 сарын timeline дахь багийн FTE өөрчлөлт (QA 3-р сараас, UI/UX 0.5→1.0), Монгол хэлний UX онцлог (кирилл фонт, соёлын нюанс), Facebook 54.24% share тоо, behavioral insights (scarcity, anchoring, reciprocity) платформын дизайнд хэрхэн ашиглах жишээнүүд.

**Where reports differed:** Claude технологийн гүнзгий дэлгэрэнгүй (database schema, API Gateway, monitoring tools, LangGraph workflow код) дээр анхаарч production-ready шийдлүүдийг санал болгосон бол GPT Монголын орон нутгийн нөхцөл (хил боомтын бодит саатал, цалингийн бодит түвшин, hiring сувгууд, хэлний онцлог, Facebook соёл) болон практик хэрэгжүүлэлтийн дэлгэрэнгүй (6 сарын багийн бүрэлдэхүүн өөрчлөлт, 90 хоногийн маркетингийн phase breakdown) дээр илүү төвлөрсөн.

### Top Areas of Agreement

|Topic|GPT|Claude|
|---|---|---|
|Багийн бүтэц|8-10 хүний hybrid баг, Монгол PM/UI/UX/QA, Remote Backend/AI/DevOps, 6 сарын төсөв ~$100-120k|8 хүний баг (6 хөгжүүлэгч + 2 бизнес), hybrid Монгол + Remote, $15-20k/сар зардал|
|Монголын цалин|Software Developer ₮2.05 сая (~$600), PM ₮2.6 сая (~$760)|Junior $300-500, Mid $600-900, Senior $1000-1500 startup-д|
|Remote talent|Senior Backend $7-12k/сар, AI $8-10k/сар (АНУ), $3-5k (Vietnam/Philippines)|Senior Backend/AI $6-12k, Philippines хямд, Vietnam техникийн чанар өндөр|
|MVP хугацаа|6 сарын хөгжүүлэлт, 2026 Q3 pilot → Q4 launch|6 сарын roadmap: foundation → core features → beta → launch|
|Технологийн стек|LangGraph agentic AI, PostgreSQL+MongoDB гибрид, AWS Tokyo/Seoul, Stripe Connect escrow|LangGraph state-driven, GPT-4o/Claude 3.5, PostgreSQL/MongoDB, AWS Tokyo 50-100ms|
|Escrow төлбөр|LiquidTrust 1% all-in vs Stripe Connect 2.9%+$0.30, milestone-based release workflow|LiquidTrust 1% micro-escrow vs Stripe 2.9%, escrow 5 үе шат (authorize → capture → hold → release/dispute)|
|AI complaint|LangGraph sentiment analysis, issue classification, priority scoring, auto-resolution/escalation|LangGraph state machine, sentiment + category + priority, confidence >0.8 auto-resolve|
|Logistics timeline|Хятад 7-10 хоног, Солонгос 10-14 хоног, АНУ 25-35 хоног, гаалийн саатал 2-3 хоног|Хятад 10-15 хоног, Солонгос 18-25 хоног, АНУ 30+ хоног|
|Decision factors|Үнэ (40%), Найдвартай байдал (35%), Харилцаа (15%), Үйлчилгээ (10%)|Price 40%, Reliability 35%, Communication 15%, Service quality 10%|
|Маркетинг сувгууд|Facebook Groups $5-10 CAC, TikTok $10-20, YouTube $20-30, Referral $5-8 (20x ROI)|Facebook-first ($5-10), TikTok micro-influencer ($10-20), Referral 20x ROI, 1.5 viral coefficient|
|90 хоногийн төлөвлөгөө|Supply seed (5-8 карго) → Demand build (200-300 buyer) → Network effects (800 MAU)|Supply seed (өдөр 1-30) → demand build (31-60) → network effects (61-90)|

### Top Areas of Disagreement

|Topic|GPT|Claude|
|---|---|---|
|Технологийн дэлгэрэнгүй|Microservices ерөнхий дурдсан, service mesh/CI-CD pipeline тодорхойгүй|Service mesh (Istio), ArgoCD+GitHub Actions CI/CD, Prometheus+Grafana+Jaeger monitoring дэлгэрэнгүй|
|Database сонголт|PostgreSQL+MongoDB гибрид санал, use case тодорхойгүй|PostgreSQL ганцаараа MVP-д хангалттай (JSONB), MongoDB Phase 2-д нэмэх|
|Монголын жишээнүүд|Замын-Үүд 24/7 (2024), Тяньжин 5,100-7,000 контейнер 90-120 хоног саатсан (2024)|Замын-Үүд дундаж 31 цаг саатал (2023), customs modernization ерөнхий|
|Roadmap урт|90 хоногийн товч төлөвлөгөө (supply→demand→network)|18 сарын урт стратеги (MVP 6→validation 3→growth 3→scale 6 сар)|
|Нийт төсөв|~$100-120k (6 сар, зөвхөн хүний нөөц)|$240k нийт (6 сар хөгжүүлэлт + 3 сар операци + 20% нөөц)|
|Багийн FTE өөрчлөлт|QA 3-р сараас, UI/UX 0.5→1.0 FTE, AI 0.5→1.0, DevOps 0.25→0.5 дэлгэрэнгүй|Багийн бүрэлдэхүүн өөрчлөлт тодорхойгүй, ерөнхий 8 хүний баг дурдсан|
|Микросервис шилжилт|12-18 сар, 10+ хөгжүүлэгчтэй болох үед|Modular monolith MVP-д, микросервис Phase 2-д (сар 9-12)|
|PWA дэлгэрэнгүй|Mobile-first PWA санал, service workers ба offline mode ерөнхий|Service worker code snippet, push notification, install prompt JavaScript жишээнүүд|
|LiquidTrust vs Stripe|LiquidTrust 1% хямд ч Mongolia-д боломжтой эсэх тодорхойгүй, Stripe workaround шаардлагатай|LiquidTrust MVP-д санал, Stripe contingency plan|
|Logistics API|Customs API integration future (2027+), manual status update MVP-д|Customs API болон карго компаний tracking API нэгтгэх дэлгэрэнгүй|