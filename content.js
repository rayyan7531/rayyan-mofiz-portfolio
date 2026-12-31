/* =============================================================
   👋  THIS IS THE ONLY FILE YOU NEED TO EDIT TO UPDATE YOUR SITE.
   -------------------------------------------------------------
   - Save the file and refresh the browser — done.
   - Keys don't need quotes. Trailing commas are OK. Comments are OK.
   - To hide a section, set it to `null` or an empty array `[]`.
   ============================================================= */

window.PORTFOLIO = {

  // ---------- Browser tab ----------
  site: {
    title:   "Rayyan Mofiz — Cloud, DevOps & Security",
    favicon: "assets/img/favicon.svg",
  },

  // ---------- Hero / header card ----------
  profile: {
    name:      "Rayyan Mofiz",
    role:      "Cloud Platform & DevOps Engineer · Kubernetes · AI Engineering",
    tagline:   "I design secure, automated multi-cloud platforms on Azure & AWS, run them on Kubernetes, and bring AI into engineering — from LLM agents to MCP-integrated developer tooling.",
    location:  "Bangalore, IN",
    avatar:    "assets/img/avatar.svg",
    resumeUrl: "assets/Rayyan-Mofiz-Resume.pdf",
  },

  // ---------- Impact metrics strip (shown right below tagline) ----------
  // The one-glance credibility bar. Keep each `metric` short (fits on one line).
  impact: [
    { metric: "40+",  label: "Workloads migrated to K8s" },
    { metric: "60%",  label: "Faster MTTR with SLOs + runbooks" },
    { metric: "35%",  label: "Cloud cost reduction (K8s rightsizing)" },
    { metric: "100%", label: "Static cloud credentials eliminated" },
    { metric: "7",    label: "Active cloud, AI & K8s certifications" },
  ],

  // ---------- Expertise pills shown in the hero ----------
  // Each gets its own brand color. Short "initials" (2–3 chars) fit the badge.
  expertise: [
    { label: "Azure",       initials: "AZ",  color: "#0078D4" },
    { label: "AWS",         initials: "AWS", color: "#FF9900" },
    { label: "Kubernetes",  initials: "K8s", color: "#326CE5" },
    { label: "DevOps",      initials: "DO",  color: "#16A34A" },
    { label: "Security",    initials: "SEC", color: "#DC2626" },
    { label: "AI / LLM",    initials: "AI",  color: "#8B5CF6" },
  ],

  // ---------- About paragraphs ----------
  about: [
    "I'm a cloud engineer specializing in Azure and AWS, with deep hands-on experience running production workloads on Kubernetes. I design CI/CD pipelines, Infrastructure as Code, and secure-by-default platforms that teams can ship on with confidence.",
    "Security is baked into everything I build — IAM, secrets, network policy, runtime posture, and compliance. I hold multiple certifications across Azure and AWS and continue to upskill as the landscape evolves.",
    "Most recently I've been working on AI systems: deploying and serving LLMs, building autonomous agents, and wiring tools into models through the Model Context Protocol (MCP) so they can safely act on real systems.",
  ],

  // ---------- Skills (grouped) ----------
  // Ordered by the way modern platform / DevOps interviews are structured:
  // delivery (CI/CD) → runtime (containers, GitOps) → IaC → clouds → security →
  // observability → AI/LLM → OS → languages.
  // `icon` is 2–3 characters shown in a colored chip next to the group name.
  // `color` sets the chip, top stripe, and item-chip tint for that card.
  skills: [
    { group: "CI / CD",                    icon: "CI",  color: "#2563EB",
      items: ["Azure DevOps YAML Pipelines", "Multi-stage Reusable Templates", "GitLab CI/CD", "Jenkins", "GitHub Actions", "Release Management"] },

    { group: "Container Orchestration",    icon: "K8s", color: "#326CE5",
      items: ["Kubernetes", "AKS", "Node Pools", "HPA", "KEDA", "Karpenter", "Network Policies", "GPU Workloads", "Istio (Sidecar & Ambient)", "Service Mesh", "Docker", "Helm"] },

    { group: "GitOps",                     icon: "GIT", color: "#EF7B4D",
      items: ["ArgoCD", "ApplicationSet", "Multi-environment Promotion", "App-of-Apps", "Progressive Delivery"] },

    { group: "Infrastructure as Code",     icon: "IaC", color: "#7B42BC",
      items: ["Terraform", "Reusable Modules", "IaC Pipelines", "Security Best Practices", "ARM Templates", "Bicep"] },

    { group: "Azure",                      icon: "AZ",  color: "#0078D4",
      items: ["Azure Networking", "AKS", "Azure Container Registry", "Key Vault", "Azure Firewall", "Application Gateway", "WAF", "NAT Gateway", "Load Balancer", "VPN Gateway", "App Service", "Virtual Machines", "Storage", "SQL DB", "Entra ID"] },

    { group: "AWS",                        icon: "AWS", color: "#FF9900",
      items: ["EKS", "ECR", "VPC", "IAM", "EC2", "S3", "Lambda", "CloudFront", "Route 53", "RDS", "DynamoDB", "Athena"] },

    { group: "Security",                   icon: "SEC", color: "#DC2626",
      items: ["Managed Identity", "Workload Identity", "IRSA", "Key Vault + AKS Integration", "Container Image Scanning", "Wiz", "Least-Privilege Principle", "Zero Trust"] },

    { group: "Monitoring & Observability", icon: "OBS", color: "#06B6D4",
      items: ["Azure Monitor", "Application Insights", "Log Analytics Workspace", "Prometheus", "Grafana", "Datadog", "OpenTelemetry"] },

    { group: "AI / GenAI / LLM",           icon: "AI",  color: "#8B5CF6",
      items: ["GenAI & LLM Engineering", "Cloud AI Agents", "Augment Code", "MCP Servers", "Agent-to-Agent Integration", "Building Autonomous Agents", "Model Deployment & Serving", "RAG / Vector DBs"] },

    { group: "Linux",                      icon: "LNX", color: "#F59E0B",
      items: ["Linux Administration", "Shell Scripting", "System Troubleshooting", "Networking Troubleshooting", "Performance Tuning"] },

    { group: "Languages & Scripting",      icon: "DEV", color: "#16A34A",
      items: ["Python", "Bash", "PowerShell", "YAML", "HCL"] },
  ],

  // ---------- Certifications ----------
  // issuer: "Microsoft" | "Amazon Web Services" | "Anthropic" | ...  (shown as badge color)
  certifications: [
    { name: "Azure Solutions Architect Expert",         issuer: "Microsoft",            code: "AZ-305",  url: "#" },
    { name: "Azure Network Engineer Associate",         issuer: "Microsoft",            code: "AZ-700",  url: "#" },
    { name: "Azure Administrator Associate",            issuer: "Microsoft",            code: "AZ-104",  url: "#" },
    { name: "Azure Database Administrator Associate",   issuer: "Microsoft",            code: "DP-300",  url: "#" },
    { name: "Azure Fundamentals",                       issuer: "Microsoft",            code: "AZ-900",  url: "#" },
    { name: "AWS Solutions Architect – Associate",      issuer: "Amazon Web Services",  code: "SAA-C03", url: "#" },
    { name: "Claude Certified Associate – Foundations", issuer: "Anthropic",            code: "CCA-F",   url: "#" },
  ],

  // ---------- Projects (grouped by category) ----------
  // The list grew large, so projects are organized into 4 themed categories.
  // Each category renders its own grid of project cards.
  //
  // A project card contains: problem statement + inline SVG architecture
  // diagram + (optional) mock terminal + impact metrics + stack chips.
  // `architecture` is a raw HTML string (inline <svg>) injected via data-bind-html.
  // The SVG uses `currentColor` which inherits the project's brand color.
  // `terminal` is OPTIONAL — only included on projects where a CLI session
  // genuinely adds value. The template hides the block when omitted.
  //
  // Every `stack` chip and every tool named in the diagrams is intentionally
  // taken from the Skills section above — one coherent vocabulary across the
  // whole site.
  projectCategories: [

    // ===================================================================
    { title: "Cloud Foundations & Governance",
      lead: "Secure, well-architected cloud baselines every workload inherits.",
      color: "#0078D4",
      projects: [
    {
      name: "Azure Landing Zone & Well-Architected Framework",
      icon: "AZ", color: "#0078D4", link: "#",
      problem: "Teams were provisioning Azure subscriptions by hand — inconsistent policies, drifted baselines, weeks of lead time per new workload. Needed an Azure Well-Architected baseline (security, reliability, cost, operations, performance) every workload inherits.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 230" role="img" aria-label="Azure landing zone architecture">
  <defs>
    <marker id="arrLZ" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-zone" x="10" y="12" width="560" height="62" rx="8"/>
  <text class="arch-zone-label" x="22" y="28">Tenant · Governance (WAF pillars)</text>
  <rect class="arch-node" x="215" y="32" width="150" height="34" rx="8"/>
  <text class="arch-node-label" x="290" y="49">Management Group</text>
  <text class="arch-sub" x="290" y="88">Entra ID · RBAC · Guardrails</text>
  <path class="arch-edge" d="M290,66 V102 M140,102 H440"/>
  <line class="arch-edge" x1="140" y1="102" x2="140" y2="130" marker-end="url(#arrLZ)"/>
  <line class="arch-edge" x1="440" y1="102" x2="440" y2="130" marker-end="url(#arrLZ)"/>
  <rect class="arch-node" x="40" y="132" width="200" height="60" rx="8"/>
  <text class="arch-node-label" x="140" y="154">Platform Subscriptions</text>
  <text class="arch-sub" x="140" y="175">Hub VNet · Firewall · Log Analytics</text>
  <rect class="arch-node" x="340" y="132" width="200" height="60" rx="8"/>
  <text class="arch-node-label" x="440" y="154">Workload Subscriptions</text>
  <text class="arch-sub" x="440" y="175">Spoke VNet · AKS · Applications</text>
  <line class="arch-edge" x1="240" y1="162" x2="340" y2="162" stroke-dasharray="4 3" marker-end="url(#arrLZ)"/>
  <text class="arch-edge-label" x="290" y="156">peering</text>
  <text class="arch-sub" x="290" y="216" style="font-weight:700">Terraform · Azure DevOps Pipelines · Workload Identity</text>
</svg>`,
      impact: [
        { label: "Sub provisioning",     value: "Days → 15 min" },
        { label: "Well-Architected score", value: "95+ across 5 pillars" },
        { label: "Policy coverage",      value: "100% · drift auto-remediated" },
      ],
      stack: ["Terraform", "Reusable Modules", "ARM Templates", "Bicep", "Azure Networking", "Entra ID", "Azure DevOps YAML Pipelines"],
    },

    {
      name: "Hybrid Identity — On-prem AD → Entra ID",
      icon: "ID", color: "#00A4EF", link: "#",
      problem: "On-prem Active Directory remained the source of truth for identity, but every new cloud workload needed Entra ID auth, Conditional Access, and passwordless service identities. Needed a secure hybrid identity fabric that both worlds trust.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240" role="img" aria-label="Hybrid identity architecture">
  <defs>
    <marker id="arrID" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-zone" x="10" y="18" width="250" height="210" rx="8"/>
  <text class="arch-zone-label" x="22" y="36">On-premises</text>
  <rect class="arch-node" x="30" y="55" width="210" height="52" rx="8"/>
  <text class="arch-node-label" x="135" y="77">Active Directory DC</text>
  <text class="arch-sub" x="135" y="95">users · groups · GPOs</text>
  <rect class="arch-node" x="30" y="130" width="210" height="52" rx="8"/>
  <text class="arch-node-label" x="135" y="152">Entra Connect Sync</text>
  <text class="arch-sub" x="135" y="170">password hash · seamless SSO</text>
  <line class="arch-edge" x1="135" y1="107" x2="135" y2="130" marker-end="url(#arrID)"/>
  <rect class="arch-zone" x="300" y="18" width="270" height="210" rx="8"/>
  <text class="arch-zone-label" x="312" y="36">Azure Tenant</text>
  <rect class="arch-node" x="325" y="55" width="220" height="52" rx="8"/>
  <text class="arch-node-label" x="435" y="77">Entra ID</text>
  <text class="arch-sub" x="435" y="95">Conditional Access · MFA</text>
  <rect class="arch-node" x="320" y="128" width="115" height="42" rx="6"/>
  <text class="arch-node-label" x="377" y="154" style="font-size:12px">AKS Workload ID</text>
  <rect class="arch-node" x="445" y="128" width="115" height="42" rx="6"/>
  <text class="arch-node-label" x="502" y="154" style="font-size:12px">App Service</text>
  <rect class="arch-node" x="320" y="178" width="115" height="42" rx="6"/>
  <text class="arch-node-label" x="377" y="204" style="font-size:12px">Key Vault</text>
  <rect class="arch-node" x="445" y="178" width="115" height="42" rx="6"/>
  <text class="arch-node-label" x="502" y="204" style="font-size:12px">SQL DB · Storage</text>
  <line class="arch-edge" x1="240" y1="156" x2="320" y2="150" marker-end="url(#arrID)"/>
  <text class="arch-edge-label" x="280" y="146">federation</text>
  <path class="arch-edge" d="M435,107 Q435,118 377,128" marker-end="url(#arrID)"/>
  <path class="arch-edge" d="M435,107 Q435,118 502,128" marker-end="url(#arrID)"/>
</svg>`,
      impact: [
        { label: "Hybrid users federated",  value: "8,000+" },
        { label: "Service passwords removed", value: "100% via Workload Identity" },
        { label: "SSO apps onboarded",       value: "40+ (SAML / OIDC)" },
      ],
      stack: ["Entra ID", "Managed Identity", "Workload Identity", "Key Vault", "PowerShell", "Linux Administration"],
    },

    {
      name: "Cloud Security & DevSecOps",
      icon: "SEC", color: "#DC2626", link: "#",
      problem: "Static cloud credentials in CI, unsigned images, Sev-1 secret leaks every quarter. Needed a shift-left pipeline teams would actually use — scanning, signing, and least-privilege guardrails baked in.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 260" role="img" aria-label="DevSecOps supply-chain architecture">
  <defs>
    <marker id="arrSEC" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-zone" x="10" y="20" width="560" height="92" rx="8"/>
  <text class="arch-zone-label" x="22" y="38">CI Pipeline</text>
  <rect class="arch-node" x="30" y="55" width="150" height="44" rx="8"/>
  <text class="arch-node-label" x="105" y="75">Dev PR</text>
  <text class="arch-sub" x="105" y="92">pre-commit · secrets scan</text>
  <rect class="arch-node" x="210" y="55" width="150" height="44" rx="8"/>
  <text class="arch-node-label" x="285" y="75">CI runner</text>
  <text class="arch-sub" x="285" y="92">Workload Identity · no static creds</text>
  <rect class="arch-node" x="390" y="55" width="160" height="44" rx="8"/>
  <text class="arch-node-label" x="470" y="75">Image Scan · Wiz</text>
  <text class="arch-sub" x="470" y="92">CVE · license · policy</text>
  <line class="arch-edge" x1="180" y1="77" x2="210" y2="77" marker-end="url(#arrSEC)"/>
  <line class="arch-edge" x1="360" y1="77" x2="390" y2="77" marker-end="url(#arrSEC)"/>
  <rect class="arch-zone" x="10" y="142" width="560" height="92" rx="8"/>
  <text class="arch-zone-label" x="22" y="160">Supply chain · Admission</text>
  <rect class="arch-node" x="30" y="177" width="150" height="44" rx="8"/>
  <text class="arch-node-label" x="105" y="197">Signed artifacts</text>
  <text class="arch-sub" x="105" y="214">ACR · ECR</text>
  <rect class="arch-node" x="210" y="177" width="150" height="44" rx="8"/>
  <text class="arch-node-label" x="285" y="197">Key Vault + AKS</text>
  <text class="arch-sub" x="285" y="214">Workload ID secret pull</text>
  <rect class="arch-node" x="390" y="177" width="160" height="44" rx="8"/>
  <text class="arch-node-label" x="470" y="197">Admission policies</text>
  <text class="arch-sub" x="470" y="214">least-privilege · zero trust</text>
  <line class="arch-edge" x1="180" y1="199" x2="210" y2="199" marker-end="url(#arrSEC)"/>
  <line class="arch-edge" x1="360" y1="199" x2="390" y2="199" marker-end="url(#arrSEC)"/>
  <path class="arch-edge" d="M470,99 C470,125 105,125 105,177" stroke-dasharray="4 3" marker-end="url(#arrSEC)"/>
  <text class="arch-edge-label" x="290" y="138">promote on pass</text>
</svg>`,
      impact: [
        { label: "Static creds in CI",            value: "100% removed" },
        { label: "Images scanned + signed in prod", value: "100%" },
        { label: "Mean time to patch CVE",         value: "9 days → 36 hrs" },
      ],
      stack: ["Workload Identity", "Managed Identity", "Container Image Scanning", "Wiz", "Key Vault + AKS Integration", "Azure DevOps YAML Pipelines", "Least-Privilege Principle"],
    },
      ],
    },

    // ===================================================================
    { title: "Cloud & Platform Migrations",
      lead: "On-prem to cloud, cluster to cluster, DB to DB — moved at scale with zero data loss.",
      color: "#0EA5E9",
      projects: [
    {
      name: "On-prem → Cloud Migration (Lift & Shift + Modernization)",
      icon: "MIG", color: "#0EA5E9", link: "#",
      problem: "Legacy datacenter running critical apps on aging VMs, monolithic middleware, and brittle file shares. Needed to migrate 100+ workloads to Azure in waves — rehosting what was urgent, modernizing what was worth it, with zero data loss and minimal downtime.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240" role="img" aria-label="Cloud migration architecture">
  <defs>
    <marker id="arrMG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-zone" x="10" y="20" width="170" height="200" rx="8"/>
  <text class="arch-zone-label" x="22" y="38">Datacenter</text>
  <rect class="arch-node" x="30" y="55" width="130" height="36" rx="6"/>
  <text class="arch-node-label" x="95" y="77" style="font-size:12px">Legacy VMs</text>
  <rect class="arch-node" x="30" y="100" width="130" height="36" rx="6"/>
  <text class="arch-node-label" x="95" y="122" style="font-size:12px">Monolith apps</text>
  <rect class="arch-node" x="30" y="145" width="130" height="36" rx="6"/>
  <text class="arch-node-label" x="95" y="167" style="font-size:12px">SQL Server · Oracle</text>
  <rect class="arch-node" x="30" y="190" width="130" height="24" rx="4"/>
  <text class="arch-node-label" x="95" y="206" style="font-size:11px">File shares</text>
  <rect class="arch-node" x="210" y="105" width="140" height="52" rx="8"/>
  <text class="arch-node-label" x="280" y="128">Assess · Plan</text>
  <text class="arch-sub" x="280" y="146">6R strategy · wave plan</text>
  <line class="arch-edge" x1="160" y1="128" x2="210" y2="128" marker-end="url(#arrMG)"/>
  <rect class="arch-zone" x="380" y="20" width="190" height="94" rx="8"/>
  <text class="arch-zone-label" x="392" y="38">Lift &amp; Shift</text>
  <rect class="arch-node" x="395" y="55" width="160" height="48" rx="6"/>
  <text class="arch-node-label" x="475" y="77">Virtual Machines · Storage</text>
  <text class="arch-sub" x="475" y="94">rehost · replatform</text>
  <rect class="arch-zone" x="380" y="130" width="190" height="94" rx="8"/>
  <text class="arch-zone-label" x="392" y="148">Modernize</text>
  <rect class="arch-node" x="395" y="162" width="160" height="26" rx="4"/>
  <text class="arch-node-label" x="475" y="180" style="font-size:12px">AKS · App Service</text>
  <rect class="arch-node" x="395" y="192" width="160" height="22" rx="4"/>
  <text class="arch-node-label" x="475" y="208" style="font-size:11px">Azure SQL DB</text>
  <path class="arch-edge" d="M350,120 C370,80 380,78 395,78" marker-end="url(#arrMG)"/>
  <path class="arch-edge" d="M350,138 C370,180 380,180 395,180" marker-end="url(#arrMG)"/>
</svg>`,
      impact: [
        { label: "Workloads migrated",     value: "100+ in 6 waves" },
        { label: "Datacenter footprint",   value: "-70% (rack decom)" },
        { label: "Modernized to PaaS / AKS", value: "~35% of fleet" },
      ],
      stack: ["Virtual Machines", "AKS", "App Service", "Azure Networking", "Storage", "SQL DB", "Terraform"],
    },

    {
      name: "Self-managed Kubernetes → AWS EKS Migration",
      icon: "K8s", color: "#FF9900", link: "#",
      problem: "Workloads were on a self-managed on-prem Kubernetes cluster nobody wanted to patch — stale control plane, manual node ops, no autoscaling story. Migrated the full fleet to AWS EKS with Karpenter, IRSA identity, and a GitOps-driven cutover to avoid big-bang risk.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240" role="img" aria-label="Kubernetes cluster migration architecture">
  <defs>
    <marker id="arrKM" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-zone" x="10" y="25" width="200" height="190" rx="8"/>
  <text class="arch-zone-label" x="22" y="43">Legacy cluster</text>
  <rect class="arch-node" x="30" y="60" width="160" height="42" rx="6"/>
  <text class="arch-node-label" x="110" y="80">Self-managed K8s</text>
  <text class="arch-sub" x="110" y="95">kubeadm · on-prem</text>
  <rect class="arch-node" x="30" y="118" width="160" height="34" rx="6"/>
  <text class="arch-node-label" x="110" y="138" style="font-size:12px">Workloads · PVs</text>
  <rect class="arch-node" x="30" y="166" width="160" height="34" rx="6"/>
  <text class="arch-node-label" x="110" y="186" style="font-size:12px">Helm releases</text>
  <rect class="arch-node" x="235" y="108" width="120" height="50" rx="8"/>
  <text class="arch-node-label" x="295" y="130">GitOps cutover</text>
  <text class="arch-sub" x="295" y="148">blue/green · DR drill</text>
  <line class="arch-edge" x1="190" y1="133" x2="235" y2="133" marker-end="url(#arrKM)"/>
  <rect class="arch-zone" x="375" y="25" width="195" height="190" rx="8"/>
  <text class="arch-zone-label" x="387" y="43">AWS EKS</text>
  <rect class="arch-node" x="395" y="60" width="160" height="42" rx="6"/>
  <text class="arch-node-label" x="475" y="80">EKS control plane</text>
  <text class="arch-sub" x="475" y="95">managed · HA</text>
  <rect class="arch-node" x="395" y="118" width="160" height="34" rx="6"/>
  <text class="arch-node-label" x="475" y="138" style="font-size:12px">Karpenter · Node Pools</text>
  <rect class="arch-node" x="395" y="166" width="160" height="34" rx="6"/>
  <text class="arch-node-label" x="475" y="186" style="font-size:12px">ECR · IRSA · VPC</text>
  <line class="arch-edge" x1="355" y1="133" x2="395" y2="133" marker-end="url(#arrKM)"/>
</svg>`,
      impact: [
        { label: "Clusters consolidated", value: "4 → 1 EKS prod" },
        { label: "Node provisioning",     value: "minutes → seconds (Karpenter)" },
        { label: "Cutover downtime",      value: "< 5 min per app (blue/green)" },
      ],
      stack: ["EKS", "ECR", "VPC", "IAM", "IRSA", "Karpenter", "Helm", "Terraform"],
    },

    {
      name: "Database Migration to Cloud",
      icon: "DB", color: "#14B8A6", link: "#",
      problem: "Dozens of databases scattered across on-prem SQL Server, Oracle, and MySQL — unpatched, unmonitored, tightly coupled to apps. Needed structured migration to managed cloud databases with schema conversion, delta sync, and near-zero-downtime cutover.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240" role="img" aria-label="Database migration architecture">
  <defs>
    <marker id="arrDB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-zone" x="10" y="25" width="190" height="190" rx="8"/>
  <text class="arch-zone-label" x="22" y="43">Source databases</text>
  <rect class="arch-node" x="30" y="60" width="150" height="38" rx="6"/>
  <text class="arch-node-label" x="105" y="82" style="font-size:12px">On-prem SQL Server</text>
  <rect class="arch-node" x="30" y="108" width="150" height="38" rx="6"/>
  <text class="arch-node-label" x="105" y="130" style="font-size:12px">Oracle · MySQL</text>
  <rect class="arch-node" x="30" y="156" width="150" height="38" rx="6"/>
  <text class="arch-node-label" x="105" y="178" style="font-size:12px">Legacy data lakes</text>
  <rect class="arch-node" x="225" y="100" width="130" height="58" rx="8"/>
  <text class="arch-node-label" x="290" y="122">Migration</text>
  <text class="arch-sub" x="290" y="140">assess · schema · delta</text>
  <text class="arch-sub" x="290" y="154">near-zero downtime</text>
  <line class="arch-edge" x1="180" y1="127" x2="225" y2="127" marker-end="url(#arrDB)"/>
  <rect class="arch-zone" x="380" y="25" width="190" height="190" rx="8"/>
  <text class="arch-zone-label" x="392" y="43">Cloud targets</text>
  <rect class="arch-node" x="400" y="60" width="150" height="34" rx="6"/>
  <text class="arch-node-label" x="475" y="80" style="font-size:12px">Azure SQL DB</text>
  <rect class="arch-node" x="400" y="102" width="150" height="34" rx="6"/>
  <text class="arch-node-label" x="475" y="122" style="font-size:12px">AWS RDS</text>
  <rect class="arch-node" x="400" y="144" width="150" height="34" rx="6"/>
  <text class="arch-node-label" x="475" y="164" style="font-size:12px">DynamoDB</text>
  <rect class="arch-node" x="400" y="186" width="150" height="24" rx="4"/>
  <text class="arch-node-label" x="475" y="202" style="font-size:11px">S3 · Storage · Athena</text>
  <line class="arch-edge" x1="355" y1="110" x2="400" y2="80" marker-end="url(#arrDB)"/>
  <line class="arch-edge" x1="355" y1="127" x2="400" y2="120" marker-end="url(#arrDB)"/>
  <line class="arch-edge" x1="355" y1="145" x2="400" y2="160" marker-end="url(#arrDB)"/>
</svg>`,
      impact: [
        { label: "Databases migrated",  value: "30+ (relational + NoSQL)" },
        { label: "Cutover downtime",    value: "< 5 min per DB" },
        { label: "Backup / PITR",       value: "Automated · tested quarterly" },
      ],
      stack: ["SQL DB", "RDS", "DynamoDB", "S3", "Storage", "Azure Networking", "Terraform"],
    },
      ],
    },

    // ===================================================================
    { title: "Kubernetes & Platform Engineering",
      lead: "One declarative platform across AKS and EKS — delivery, cost, and observability as first-class citizens.",
      color: "#326CE5",
      projects: [
    {
      name: "Multi-cloud Kubernetes & GitOps",
      icon: "K8s", color: "#326CE5", link: "#",
      problem: "Two clusters (AKS + EKS), two toolchains, zero consistency. Needed one declarative source of truth, safe progressive delivery, and audit-grade change history.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240" role="img" aria-label="Multi-cloud GitOps architecture">
  <defs>
    <marker id="arrGO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-node" x="20" y="95" width="110" height="50" rx="8"/>
  <text class="arch-node-label" x="75" y="115">Git repo</text>
  <text class="arch-sub" x="75" y="133">source of truth</text>
  <line class="arch-edge" x1="130" y1="120" x2="195" y2="120" marker-end="url(#arrGO)"/>
  <rect class="arch-node" x="200" y="95" width="140" height="50" rx="8"/>
  <text class="arch-node-label" x="270" y="115">ArgoCD</text>
  <text class="arch-sub" x="270" y="133">root-app · app-of-apps</text>
  <rect class="arch-node" x="420" y="35" width="140" height="48" rx="8"/>
  <text class="arch-node-label" x="490" y="53">AKS · Azure</text>
  <text class="arch-sub" x="490" y="71">prod · staging</text>
  <rect class="arch-node" x="420" y="155" width="140" height="48" rx="8"/>
  <text class="arch-node-label" x="490" y="173">EKS · AWS</text>
  <text class="arch-sub" x="490" y="191">prod · staging</text>
  <path class="arch-edge" d="M340,115 C375,95 390,70 420,59" marker-end="url(#arrGO)"/>
  <path class="arch-edge" d="M340,125 C375,145 390,170 420,179" marker-end="url(#arrGO)"/>
  <text class="arch-edge-label" x="380" y="88">sync</text>
  <rect class="arch-zone" x="150" y="205" width="300" height="28" rx="6"/>
  <text class="arch-zone-label" x="300" y="222" text-anchor="middle">Progressive Delivery · Network Policies · Helm</text>
</svg>`,
      impact: [
        { label: "Clusters managed",            value: "6 (AKS + EKS)" },
        { label: "Deploy frequency",            value: "80+ / day" },
        { label: "Failed rollout blast radius", value: "~2% of traffic" },
      ],
      stack: ["Kubernetes", "AKS", "EKS", "ArgoCD", "ApplicationSet", "App-of-Apps", "Helm", "Progressive Delivery", "Network Policies"],
    },

    {
      name: "Kubernetes Cost Optimization",
      icon: "$", color: "#16A34A", link: "#",
      problem: "Cloud bill climbing 20% QoQ with CPU utilization under 15%. Overprovisioned requests, zombie workloads, no cost visibility per team.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240" role="img" aria-label="Kubernetes cost optimization architecture">
  <defs>
    <marker id="arrKO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-node" x="40" y="25" width="130" height="38" rx="8"/>
  <text class="arch-node-label" x="105" y="47">Prometheus</text>
  <rect class="arch-node" x="225" y="25" width="130" height="38" rx="8"/>
  <text class="arch-node-label" x="290" y="47">Cost rules</text>
  <rect class="arch-node" x="410" y="25" width="130" height="38" rx="8"/>
  <text class="arch-node-label" x="475" y="47">Grafana reports</text>
  <line class="arch-edge" x1="170" y1="44" x2="225" y2="44" marker-end="url(#arrKO)"/>
  <line class="arch-edge" x1="355" y1="44" x2="410" y2="44" marker-end="url(#arrKO)"/>
  <path class="arch-edge" d="M290,63 V90 M105,90 H475"/>
  <line class="arch-edge" x1="105" y1="90" x2="105" y2="118" marker-end="url(#arrKO)"/>
  <line class="arch-edge" x1="290" y1="90" x2="290" y2="118" marker-end="url(#arrKO)"/>
  <line class="arch-edge" x1="475" y1="90" x2="475" y2="118" marker-end="url(#arrKO)"/>
  <rect class="arch-node" x="25" y="120" width="160" height="50" rx="8"/>
  <text class="arch-node-label" x="105" y="140">KEDA</text>
  <text class="arch-sub" x="105" y="158">scale-to-zero · event-driven</text>
  <rect class="arch-node" x="210" y="120" width="160" height="50" rx="8"/>
  <text class="arch-node-label" x="290" y="140">Karpenter</text>
  <text class="arch-sub" x="290" y="158">right-sized nodes · spot</text>
  <rect class="arch-node" x="395" y="120" width="160" height="50" rx="8"/>
  <text class="arch-node-label" x="475" y="140">HPA tuning</text>
  <text class="arch-sub" x="475" y="158">request / limit rightsizing</text>
  <rect class="arch-node" x="140" y="195" width="300" height="34" rx="8"/>
  <text class="arch-node-label" x="290" y="215">GitOps PR → review → merge</text>
  <line class="arch-edge" x1="290" y1="170" x2="290" y2="195" marker-end="url(#arrKO)"/>
</svg>`,
      terminal: [
        { cmd: "kubectl top pod -A --sum-by=namespace | sort -k3 -rh | head -5",
          out: ["NAMESPACE        CPU(cores)   MEMORY",
                "data-platform    4120m        18Gi",
                "ml-training      3850m        24Gi",
                "search-api       980m         6Gi"] },
        { cmd: "kubectl get hpa,scaledobject -A | wc -l",
          out: ["128"] },
      ],
      impact: [
        { label: "Monthly spend",       value: "-35%" },
        { label: "Avg CPU utilization", value: "14% → 52%" },
        { label: "Spot adoption",       value: "68% of batch" },
      ],
      stack: ["Karpenter", "KEDA", "HPA", "Node Pools", "Prometheus", "Grafana"],
    },

    {
      name: "Monitoring & Observability Platform",
      icon: "OBS", color: "#06B6D4", link: "#",
      problem: "Three logging tools, two metric stacks, no traces. On-call meant guessing. Needed one OpenTelemetry-first platform with SLOs that page the right human.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 260" role="img" aria-label="Observability platform architecture">
  <defs>
    <marker id="arrOBS" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-node" x="60" y="20" width="140" height="42" rx="8"/>
  <text class="arch-node-label" x="130" y="40">Applications</text>
  <text class="arch-sub" x="130" y="55">OTel SDK · auto-instr</text>
  <rect class="arch-node" x="240" y="20" width="160" height="42" rx="8"/>
  <text class="arch-node-label" x="320" y="40">OTel Collector</text>
  <text class="arch-sub" x="320" y="55">agent + gateway</text>
  <line class="arch-edge" x1="200" y1="41" x2="240" y2="41" marker-end="url(#arrOBS)"/>
  <rect class="arch-node" x="30" y="105" width="150" height="46" rx="8"/>
  <text class="arch-node-label" x="105" y="125">Prometheus</text>
  <text class="arch-sub" x="105" y="143">metrics · long-term</text>
  <rect class="arch-node" x="215" y="105" width="150" height="46" rx="8"/>
  <text class="arch-node-label" x="290" y="125">Log Analytics WS</text>
  <text class="arch-sub" x="290" y="143">logs · KQL</text>
  <rect class="arch-node" x="400" y="105" width="150" height="46" rx="8"/>
  <text class="arch-node-label" x="475" y="125">Application Insights</text>
  <text class="arch-sub" x="475" y="143">traces · dependencies</text>
  <path class="arch-edge" d="M320,62 C320,85 105,85 105,105" marker-end="url(#arrOBS)"/>
  <line class="arch-edge" x1="320" y1="62" x2="290" y2="105" marker-end="url(#arrOBS)"/>
  <path class="arch-edge" d="M320,62 C320,85 475,85 475,105" marker-end="url(#arrOBS)"/>
  <rect class="arch-node" x="60" y="195" width="220" height="44" rx="8"/>
  <text class="arch-node-label" x="170" y="215">Grafana · SLO dashboards</text>
  <text class="arch-sub" x="170" y="231">SLO rules · burn-rate alerts</text>
  <rect class="arch-node" x="320" y="195" width="200" height="44" rx="8"/>
  <text class="arch-node-label" x="420" y="215">Azure Monitor · Datadog</text>
  <text class="arch-sub" x="420" y="231">routing · on-call escalation</text>
  <path class="arch-edge" d="M105,151 C105,175 170,175 170,195" marker-end="url(#arrOBS)"/>
  <line class="arch-edge" x1="290" y1="151" x2="200" y2="195" marker-end="url(#arrOBS)"/>
  <path class="arch-edge" d="M475,151 C475,175 420,175 420,195" marker-end="url(#arrOBS)"/>
  <line class="arch-edge" x1="280" y1="217" x2="320" y2="217" marker-end="url(#arrOBS)"/>
</svg>`,
      impact: [
        { label: "MTTR",           value: "-60%" },
        { label: "Alert noise",    value: "-70% after SLO rewrite" },
        { label: "Trace coverage", value: "~95% of services" },
      ],
      stack: ["OpenTelemetry", "Prometheus", "Grafana", "Azure Monitor", "Application Insights", "Log Analytics Workspace", "Datadog"],
    },

    {
      name: "Platform Operations & Incident Response",
      icon: "OPS", color: "#F97316", link: "#",
      problem: "Beyond building the platform, I run it. Clusters and service meshes need patching without taking prod down, new apps need a safe on-ramp, pipelines need to exist before day one, and when a Sev-1 or security breach hits at 3 a.m., someone has to drive the call to resolution.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 260" role="img" aria-label="Platform operations and incident response architecture">
  <defs>
    <marker id="arrOPS" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-zone" x="10" y="18" width="180" height="222" rx="8"/>
  <text class="arch-zone-label" x="22" y="36">Build / Onboard</text>
  <rect class="arch-node" x="30" y="55" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="100" y="75">New app onboarding</text>
  <text class="arch-sub" x="100" y="90">repo · namespace · RBAC</text>
  <rect class="arch-node" x="30" y="108" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="100" y="128">Pipeline bootstrap</text>
  <text class="arch-sub" x="100" y="143">from-scratch YAML</text>
  <rect class="arch-node" x="30" y="161" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="100" y="181">Reusable templates</text>
  <text class="arch-sub" x="100" y="196">multi-stage · gated</text>
  <rect class="arch-zone" x="200" y="18" width="180" height="222" rx="8"/>
  <text class="arch-zone-label" x="212" y="36">Operate / Upgrade</text>
  <rect class="arch-node" x="220" y="55" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="290" y="75">AKS / EKS upgrade</text>
  <text class="arch-sub" x="290" y="90">control plane · nodes</text>
  <rect class="arch-node" x="220" y="108" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="290" y="128">Istio upgrade</text>
  <text class="arch-sub" x="290" y="143">canary revision rollout</text>
  <rect class="arch-node" x="220" y="161" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="290" y="181">Helm release ops</text>
  <text class="arch-sub" x="290" y="196">drift · rollback</text>
  <rect class="arch-zone" x="390" y="18" width="180" height="222" rx="8"/>
  <text class="arch-zone-label" x="402" y="36">Respond</text>
  <rect class="arch-node" x="410" y="55" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="480" y="75">On-call war room</text>
  <text class="arch-sub" x="480" y="90">triage · comms · recovery</text>
  <rect class="arch-node" x="410" y="108" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="480" y="128">Security breach call</text>
  <text class="arch-sub" x="480" y="143">contain · rotate · patch</text>
  <rect class="arch-node" x="410" y="161" width="140" height="40" rx="6"/>
  <text class="arch-node-label" x="480" y="181">Postmortem</text>
  <text class="arch-sub" x="480" y="196">runbook · action items</text>
  <line class="arch-edge" x1="170" y1="128" x2="220" y2="128" marker-end="url(#arrOPS)"/>
  <line class="arch-edge" x1="360" y1="128" x2="410" y2="128" marker-end="url(#arrOPS)"/>
  <path class="arch-edge" d="M480,201 C480,222 100,222 100,201" stroke-dasharray="4 3" marker-end="url(#arrOPS)"/>
  <text class="arch-edge-label" x="290" y="236" text-anchor="middle">lessons feed back into onboarding + upgrades</text>
</svg>`,
      impact: [
        { label: "Clusters upgraded with zero prod downtime", value: "AKS + EKS · n-2 → latest" },
        { label: "New apps onboarded",                        value: "25+ via templated pipeline" },
        { label: "Sev-1 / security bridges led",              value: "15+ to resolution + postmortem" },
      ],
      stack: ["Kubernetes", "AKS", "Istio (Sidecar & Ambient)", "Helm", "Azure DevOps YAML Pipelines", "Multi-stage Reusable Templates", "Release Management", "Linux Administration"],
    },
      ],
    },

    // ===================================================================
    { title: "AI & Automation",
      lead: "LLM agents, MCP-integrated tooling, and GenAI systems that act safely on real infrastructure.",
      color: "#8B5CF6",
      projects: [
    {
      name: "AI-powered DevOps Engineering",
      icon: "AI", color: "#8B5CF6", link: "#",
      problem: "Engineers burned hours on repetitive ops — triaging alerts, writing boilerplate pipelines, chasing why a deploy failed. Perfect job for an LLM with real tools wired in through MCP.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 240" role="img" aria-label="AI-powered DevOps architecture">
  <defs>
    <marker id="arrMCP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-node" x="20" y="95" width="115" height="44" rx="8"/>
  <text class="arch-node-label" x="77" y="117">Chat · CLI</text>
  <line class="arch-edge" x1="135" y1="117" x2="195" y2="117" marker-end="url(#arrMCP)"/>
  <text class="arch-edge-label" x="165" y="110">prompt</text>
  <rect class="arch-node" x="195" y="80" width="155" height="76" rx="10"/>
  <text class="arch-node-label" x="272" y="105">Cloud AI Agent</text>
  <text class="arch-sub" x="272" y="124">Augment Code · tool-use</text>
  <text class="arch-sub" x="272" y="140">autonomous agent loop</text>
  <rect class="arch-node" x="410" y="25" width="150" height="34" rx="6"/>
  <text class="arch-node-label" x="485" y="42">kubectl (read-only)</text>
  <rect class="arch-node" x="410" y="70" width="150" height="34" rx="6"/>
  <text class="arch-node-label" x="485" y="87">Git · PRs / issues</text>
  <rect class="arch-node" x="410" y="115" width="150" height="34" rx="6"/>
  <text class="arch-node-label" x="485" y="132">Incident ticket MCP</text>
  <rect class="arch-node" x="410" y="160" width="150" height="34" rx="6"/>
  <text class="arch-node-label" x="485" y="177">Logs · metrics · traces</text>
  <path class="arch-edge" d="M350,118 C380,118 385,42 410,42" marker-end="url(#arrMCP)"/>
  <path class="arch-edge" d="M350,118 C380,118 385,87 410,87" marker-end="url(#arrMCP)"/>
  <path class="arch-edge" d="M350,118 C380,118 385,132 410,132" marker-end="url(#arrMCP)"/>
  <path class="arch-edge" d="M350,118 C380,118 385,177 410,177" marker-end="url(#arrMCP)"/>
  <text class="arch-edge-label" x="380" y="72">MCP Server</text>
  <rect class="arch-zone" x="140" y="200" width="310" height="30" rx="6"/>
  <text class="arch-zone-label" x="295" y="218" text-anchor="middle">Audit log · policy guardrails · rate limits</text>
</svg>`,
      terminal: [
        { cmd: "devbot \"why did checkout-api canary fail in prod at 14:02?\"",
          out: ["→ reading rollout events, logs, and traces (3 MCP tools)",
                "Root cause: 503s from feature-flag service (p99 2.4s).",
                "Linked: rollout events, Grafana panel, incident INC-4821."] },
      ],
      impact: [
        { label: "Alert triage time",     value: "15 min → 90 sec" },
        { label: "Pipeline PRs authored", value: "120+" },
        { label: "Tool calls",            value: "Signed, rate-limited, audited" },
      ],
      stack: ["Cloud AI Agents", "MCP Servers", "Augment Code", "Building Autonomous Agents", "Agent-to-Agent Integration", "Python", "OpenTelemetry"],
    },

    {
      name: "GenAI & LLM Serving Platform",
      icon: "GEN", color: "#A855F7", link: "#",
      problem: "The business wanted real GenAI features — not demos. That meant serving models reliably on GPU Kubernetes, grounding them with RAG, and shipping agents that can safely act on internal systems via MCP.",
      architecture: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 260" role="img" aria-label="GenAI engineering architecture">
  <defs>
    <marker id="arrGEN" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".85"/>
    </marker>
  </defs>
  <rect class="arch-node" x="20" y="100" width="105" height="44" rx="8"/>
  <text class="arch-node-label" x="72" y="118">User · App</text>
  <text class="arch-sub" x="72" y="135">web · agent</text>
  <line class="arch-edge" x1="125" y1="122" x2="165" y2="122" marker-end="url(#arrGEN)"/>
  <rect class="arch-node" x="165" y="90" width="145" height="68" rx="10"/>
  <text class="arch-node-label" x="237" y="112">Gateway</text>
  <text class="arch-sub" x="237" y="130">auth · quotas</text>
  <text class="arch-sub" x="237" y="145">routing · caching</text>
  <rect class="arch-node" x="355" y="30" width="205" height="46" rx="8"/>
  <text class="arch-node-label" x="457" y="50">Self-hosted LLM</text>
  <text class="arch-sub" x="457" y="67">GPU Workloads · AKS / EKS</text>
  <rect class="arch-node" x="355" y="100" width="205" height="46" rx="8"/>
  <text class="arch-node-label" x="457" y="120">Managed LLM</text>
  <text class="arch-sub" x="457" y="137">Cloud AI service · fallback</text>
  <path class="arch-edge" d="M310,110 C335,80 340,55 355,53" marker-end="url(#arrGEN)"/>
  <line class="arch-edge" x1="310" y1="124" x2="355" y2="123" marker-end="url(#arrGEN)"/>
  <rect class="arch-zone" x="340" y="160" width="230" height="48" rx="8"/>
  <text class="arch-zone-label" x="455" y="175" text-anchor="middle">Retrieval (RAG)</text>
  <rect class="arch-node" x="355" y="180" width="100" height="22" rx="6"/>
  <text class="arch-node-label" x="405" y="191" style="font-size:11px">RAG pipeline</text>
  <rect class="arch-node" x="465" y="180" width="95" height="22" rx="6"/>
  <text class="arch-node-label" x="513" y="191" style="font-size:11px">Vector DB</text>
  <path class="arch-edge" d="M310,140 C335,160 340,180 355,191" marker-end="url(#arrGEN)"/>
  <rect class="arch-node" x="20" y="220" width="540" height="30" rx="8"/>
  <text class="arch-node-label" x="290" y="235">MCP Servers · search · tickets · cloud ops · guardrails</text>
  <line class="arch-edge" x1="237" y1="158" x2="237" y2="220" marker-end="url(#arrGEN)"/>
</svg>`,
      terminal: [
        { cmd: "curl -s $GW/v1/chat/completions -d @req.json | jq '.usage'",
          out: ["{", "  \"prompt_tokens\": 812,", "  \"completion_tokens\": 214,", "  \"cost_usd\": 0.0021", "}"] },
        { cmd: "kubectl get hpa llm-inference -n ai",
          out: ["NAME             REFERENCE                 REPLICAS   TARGETS",
                "llm-inference    Deployment/llm-inference  4/8        gpu:72%"] },
      ],
      impact: [
        { label: "P95 latency",        value: "740 ms" },
        { label: "Cost / 1K tokens",   value: "-45% via caching + routing" },
        { label: "RAG grounding",      value: "Citations on 100% answers" },
      ],
      stack: ["GenAI & LLM Engineering", "Model Deployment & Serving", "RAG / Vector DBs", "MCP Servers", "Cloud AI Agents", "GPU Workloads", "Kubernetes"],
    },
      ],
    },

  ],

  // ---------- Work experience (newest first) ----------
  experience: [
    { company: "Bounteous",   role: "Senior DevOps Engineer", period: "Apr 2025 — Present", highlights: [
      "Developed AI-powered DevOps agents using Claude, MCP servers and Augment, integrating Jira, GitHub, Confluence, Slack and observability platforms to automate engineering workflows.",
      "Built intelligent ticket-to-PR automation and GenAI-powered Kubernetes troubleshooting using Azure OpenAI, Fluent Bit and KQL for automated root-cause analysis.",
      "Led AKS and EKS cluster upgrades, managed production troubleshooting, and implemented advanced Kubernetes capabilities including Istio (sidecar and ambient mesh), KEDA, Karpenter and GPU workloads.",
      "Engineered GitOps-based deployment platforms using Argo CD, ApplicationSets and Helm, alongside reusable Azure DevOps and GitLab CI/CD pipelines.",
      "Developed multi-cloud Terraform automation for Azure and AWS, implementing secure infrastructure provisioning, remote state management and approval-based deployments.",
      "Implemented cloud-native security using IRSA, Workload Identity, Key Vault, Managed Identities, network policies and container vulnerability scanning.",
      "Established observability and incident management using Prometheus, Grafana and Azure Monitor, driving production RCA and cloud cost optimization.",
    ] },
    { company: "Infosys Limited",  role: "Associate Consultant",     period: "Jul 2024 — Apr 2025",    highlights: [
      "Engineered multi-stage CI/CD pipelines for containerized applications, implementing automated blue-green and canary deployments using Kubernetes and Helm.",
      "Automated multi-environment Kubernetes deployments using Argo CD ApplicationSets and GitOps-based release management.",
      "Provisioned and standardized multi-cloud infrastructure across Azure and AWS using reusable Terraform modules and remote state management.",
      "Implemented cloud monitoring and application diagnostics using Azure Monitor, Application Insights and Log Analytics, leveraging KQL for performance troubleshooting and cost optimization.",
      "Designed secure Azure networking architectures using NSGs, NAT Gateways, custom route tables and VNet peering.",
      "Implemented cloud governance and identity management using Microsoft Entra ID, RBAC and Azure Policy across production and non-production environments.",
    ] },
    { company: "Ingram Micro",   role: "Cloud Solution Engineer",  period: "Jul 2021 — Jun 2024",    highlights: [
      "Designed and implemented enterprise Azure Landing Zones aligned with Microsoft's Cloud Adoption Framework, including hub-and-spoke networking, ExpressRoute, VPN Gateway and Network Virtual Appliances.",
      "Executed enterprise lift-and-shift migrations from on-premises and AWS environments to Azure using Azure Migrate, including infrastructure assessment, database migration and post-migration optimization.",
      "Developed reusable Terraform modules for networking, compute and storage to standardize infrastructure provisioning across customer environments.",
      "Engineered secure hybrid cloud networking using Azure Firewall, Application Gateway, WAF, Load Balancers, custom routing and Private Connectivity.",
      "Implemented hybrid identity integration using Azure AD Connect to synchronize on-premises Active Directory with Microsoft Entra ID.",
      "Built and maintained Jenkins and Azure DevOps CI/CD pipelines, integrating Groovy automation, Docker-based build agents, vulnerability scanning and deployment rollback strategies.",
      "Implemented Kubernetes GitOps deployments using Argo CD to automate application releases and maintain Git-based configuration management.",
    ] },
  ],

  // ---------- Awards & Recognition ----------
  // Shown as an auto-rotating, infinite-looping carousel.
  // `color` sets the accent stripe + badge tint on that slide.
  // Optional `quote` + `quoteBy` + `quoteRole` render a cited endorsement
  // directly on the award card (the reason the award was given).
  awards: [
    { title: "People Champion Award",            issuer: "Bounteous",         year: "2026", color: "#F59E0B",
      description: "Recognized for fostering a people-first and collaborative culture through strong teamwork, high-impact technical contributions, continuous support for colleagues, and repeated client appreciation.",
      quote:     "I am proud to nominate Rayyan for the People Champion Award for consistently promoting a people-first, inclusive, and collaborative culture since joining the project. He has quickly come up to speed and delivered high-impact technical work while actively engaging with teammates across functions. His collaborative approach, willingness to support colleagues, and eagerness to learn have strengthened team alignment. Ryan has also been appreciated by the client numerous times for his contributions, further reflecting his positive impact.",
      quoteBy:   "Engineering",
      quoteRole: "Manager" },

    { title: "Pat on the Back Award",          issuer: "Bounteous",           year: "2025", color: "#0078D4",
      description: "Recognized for a proactive, customer-focused approach, adaptability in complex client environments, and dedication to delivering customer satisfaction despite limited documentation.",
      quote:     "This award is proudly presented to Rayyan Mof for his unwavering dedication to customer satisfaction and exemplary contributions as a new team member. Despite facing limited documentation and navigating complex client environments, Rayyan has consistently demonstrated a proactive, customer-focused approach. Congratulations, Rayyan, on this well-deserved recognition!",
      quoteBy:   "Engineering ",
      quoteRole: "Manager" },

    { title: "Above & Beyond Award",           issuer: "Bounteous",     year: "2026", color: "#FF9900",
      description: "Recognized for outstanding contributions to security remediation, strong technical execution, and teamwork, successfully overcoming project challenges while earning leadership appreciation and achieving AWS Solutions Architect Associate certification.",
      quote:     "Massive appreciation to Rayyan for his vital contribution and dedication to the security remediation initiative. Rayyan's strong technical execution and teamwork helped the team navigate challenges, from running initiative queries to safely isolating data. His consistent support and hard work behind the scenes ensured the successful completion of the project, earning high praise from leadership. Thank you, Ryan, for keeping the momentum going and delivering fantastic results. He also successfully achieved the AWS Certified Solutions Architect – Associate certification.",
      quoteBy:   "Engineering ",
      quoteRole: "Manager" },

    { title: "Spot Light Award",     issuer: "Bounteous",      year: "2026", color: "#8B5CF6",
      description: "Recognized for thorough verification, detailed log analysis, and proactive testing support, contributing to timely delivery and successful execution during the end-of-month freeze.",
      quote:     "Thank you for the detailed verification log analysis and test reruns, which helped the team deliver within a tight timeline and successfully navigate the end-of-month freeze.",
      quoteBy:   "Resource ",
      quoteRole: "Manager" },

    { title: "ACE Award",               issuer: "Bounteous",        year: "2026", color: "#DC2626",
      description: "Recognized for exceptional ownership, proactive initiative, technical problem-solving, and continuous support for teammates through knowledge sharing, collaboration, and a strong team-first mindset..",
      quote:     "Rayyan has consistently demonstrated exceptional collaboration, ownership, and initiative throughout the project. He proactively takes responsibility for various epics and tasks, with the initiative being a notable example of his contributions. Beyond his individual responsibilities, he actively supports fellow team members through research, technical investigations, and problem-solving. His willingness to share knowledge, guide colleagues, and go beyond assigned tasks reflects a strong team-first mindset.",
      quoteBy:   "Engineering ",
      quoteRole: "Manager" },
  ],

  // ---------- Contact ----------
  contact: {
    email: "raynmfz@gmail.com",
    socials: [
      { label: "LinkedIn", url: "https://linkedin.com/in/rayyan-mofiz" },
      { label: "Email",    url: "mailto:raynmfz@gmail.com" },
    ],
  },

};
