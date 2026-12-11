
(() => {
  const S = window.SITE;
  const root = document.querySelector("#credentials");
  const gallery = root?.querySelector("#certs");
  const columns = root?.querySelector(".cols");

  if (
    !S ||
    !Array.isArray(S.certifications) ||
    !gallery ||
    !columns ||
    gallery.dataset.ready
  ) return;

  const B = "assets/badges/";
  const P = "assets/certificates/";
  const C = "https://www.credly.com/badges/";

  const AWS = "AWS Training & Certification";
  const IBM = "IBM SkillsBuild";

  const existing = [...S.certifications];

  const credentials = [
    [
      "AWS Agentic AI Demonstrated",
      AWS,
      "aws-agentic-ai-demonstrated.png",
      [
        "AWS Agentic AI 3d22dedb-f710-4907-893a-4a015ef166a1.pdf"
      ],
      "3a0743d6-da43-43c0-a59c-bae52707b566",
      "8 Dec 2026"
    ],
    [
      "AWS MLOps Demonstrated",
      AWS,
      "aws-mlops-demonstrated.png",
      [
        "AWS MLOps 82c30140-b2ae-49ef-9f8b-299e2e0b6f34.pdf"
      ],
      "53b995db-e98a-43b2-b8c7-52a6508d8542",
      "9 Dec 2026"
    ],
    [
      "AWS Databases for Agentic AI Demonstrated",
      AWS,
      "aws-databases-for-agentic-ai-demonstrated.png",
      [
        "AWS Databases for Agentic AI ea55218b-087f-41a1-bd0f-d26fbd53310d.pdf"
      ],
      "e9c69b0d-d1cd-4d5c-b43a-b7cc0976c65d",
      "8 Dec 2026"
    ],
    [
      "AWS Securing Agent Identities Demonstrated",
      AWS,
      "aws-securing-agent-identities-demonstrated.png",
      [
        "AWS Securing Agent Identities ea36439d-3be1-4d02-9757-8cc372028a5d.pdf"
      ],
      "d4f2700b-48c8-4808-9bb9-89187157e751",
      "8 Dec 2026"
    ],
    [
      "AWS Data Lakehouse Demonstrated",
      AWS,
      "aws-data-lakehouse-demonstrated.png",
      [
        "AWS Data Lakehouse Certificate 8014c106-9162-444a-8130-723d96402363.pdf"
      ],
      "3b4db6b2-d147-41c6-84c2-a434da450ba0",
      "7 Dec 2026"
    ],
    [
      "AWS Data Streaming Demonstrated",
      AWS,
      "aws-data-streaming-demonstrated.png",
      [
        "AWS Data Streaming f203ad0a-682c-4cf4-b86f-936069effea1.pdf"
      ],
      "bfe965bc-49cd-4d0a-8f01-6f99d5f3d2d9",
      "8 Dec 2026"
    ],
    [
      "AWS Data Visualization Demonstrated",
      AWS,
      "aws-data-visualization-demonstrated.png",
      [
        "AWS Data Visulization Certificate cbf34618-6f02-424a-9ef0-6f1858572b2f.pdf",
        "aws-data-visualization.pdf"
      ],
      "a35ba2d9-490e-4405-bc61-9c2769685dad",
      "5 Dec 2026"
    ],
    [
      "Retrieval-Augmented Generation for Enhanced AI Outputs",
      IBM,
      "retrieval-augmented-generation-for-enhanced-ai-outp.png",
      [
        "Completion Certificate _ SkillsBuild RAG.pdf",
        "ibm-rag-enhanced-ai.pdf"
      ],
      "c3a08165-fa44-430c-b3e1-9ce46e581f50",
      "3 Dec 2026"
    ],
    [
      "Cloud Computing Fundamentals",
      IBM,
      "cloud-computing-fundamentals.png",
      [
        "Completion Certificate _ SkillsBuild Cloud.pdf",
        "ibm-cloud-fundamentals.pdf"
      ],
      "0f368b27-e406-42f0-9892-e416a9cc2089",
      "4 Dec 2026"
    ],
    [
      "McKinsey.org Forward Program",
      "McKinsey.org",
      "mckinsey-org-forward-program (1).png",
      [
        "McKinsey_Forward_Program.pdf"
      ],
      "8adfae40-a6d9-429f-acf8-d3ebf3c07862"
    ],
    [
      "Use Generative AI for Software Development",
      IBM,
      "",
      [
        "Completion Certificate _ SkillsBuild Gen AI.pdf",
        "ibm-generative-ai-software-development.pdf",
        "Completion Certificate _ SkillsBuild.pdf"
      ],
      "",
      "3 Dec 2026"
    ],
    [
      "Introduction to Artificial Intelligence",
      IBM,
      "",
      [
        "Completion Certificate _ SkillsBuild  Intro to AI.pdf",
        "ibm-introduction-to-ai.pdf"
      ],
      "",
      "7 Feb 2023"
    ],
    [
      "INSPIRE (International Student Professional Readiness Education) Program Certification",
      "Pace University",
      "inspire-international-student-professional-readiness-education-program-certification.png",
      [],
      "c48e0064-7d79-4eda-9c08-81640fdfe38b"
    ],
    [
      "Job Application Essentials",
      IBM,
      "job-application-essentials.png",
      [
        "Completion Certificate _ SkillsBuild Job Essentials.pdf",
        "ibm-job-application-essentials.pdf"
      ],
      "16e9b955-5f4e-472c-b201-3e0b47bf5a9d",
      "23 Aug 2021"
    ]
  ];

  const normalize = value => {
    const name = String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

    if (/\binspire\b/.test(name)) {
      return "pace inspire";
    }

    if (
      name.includes("mckinsey") &&
      name.includes("forward")
    ) {
      return "mckinsey forward";
    }

    return name.replace(/^ibm (skillsbuild )?/, "");
  };

  const unique = values => [
    ...new Set(values.filter(Boolean))
  ];

  const pdfVariants = filename => {
    const base = filename.replace(/\.pdf$/i, "");

    return [
      P + filename,
      P + base + "(1).pdf",
      P + base + "(2).pdf",
      P + base + "(3).pdf"
    ];
  };

  const used = new Set();

  const prepared = credentials.map(
    ([t, issuer, image, files, badge, date]) => {

      const key = normalize(t);

      const previous =
        existing.find(c => normalize(c.t) === key) || {};

      used.add(key);

      const pdfPaths = unique([
        ...files.map(file => P + file),
        previous.pdf,
        ...files.flatMap(pdfVariants)
      ]);

      return {
        ...previous,

        t,
        issuer,

        s: previous.s ||
          [issuer, date].filter(Boolean).join(" · "),

        d: previous.d ||
          (
            badge
              ? "Verified on Credly"
              : "Certificate of completion"
          ),

        img: image
          ? B + image
          : previous.img || "",

        originalImage: previous.img || "",

        pdf: pdfPaths[0] || "",

        pdfPaths,

        credly: badge
          ? C + badge + "/public_url"
          : previous.credly || "",

        blurb: previous.blurb ||
          "View the certificate or verified digital badge."
      };
    }
  );

  // Preserve all unmatched original certifications.

  const extras = existing.filter(c => {
    const key = normalize(c.t);

    if (used.has(key)) return false;

    used.add(key);
    return true;
  });

  // INSPIRE and Job Application Essentials stay last.

  S.certifications.splice(
    0,
    S.certifications.length,
    ...prepared.slice(0, 12),
    ...extras,
    ...prepared.slice(12)
  );

  // Keep education and publications in two columns.
  // Certifications span the complete content width.

  const certColumn = gallery.parentElement;

  columns.classList.add("credentials-top");
  certColumn.classList.add("credentials-bottom");

  const heading = certColumn.querySelector(".eyebrow");

  if (
    heading &&
    !certColumn.querySelector(".credentials-heading")
  ) {
    const headingRow = document.createElement("div");

    headingRow.className = "credentials-heading";

    heading.before(headingRow);

    heading.textContent =
      "Certifications & Professional Development";

    const profile = document.createElement("a");

    profile.href =
      "https://www.credly.com/users/saloni-nathani/";

    profile.target = "_blank";
    profile.rel = "noopener noreferrer";
    profile.textContent = "View all badges on Credly ↗";

    headingRow.append(heading, profile);
  }

  const create = (tag, className, text) => {
    const el = document.createElement(tag);

    if (className) el.className = className;
    if (text) el.textContent = text;

    return el;
  };

  const styles = document.createElement("style");

  styles.id = "credentials-gallery-styles";

  styles.textContent = `

    #credentials .credentials-top {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3rem;
      align-items: start;
    }

    #credentials .credentials-bottom {
      grid-column: 1 / -1;
      min-width: 0;
      width: 100%;
      margin-top: 1rem;
    }

    #credentials .credentials-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      margin-bottom: 1.5rem;
    }

    #credentials .credentials-heading .eyebrow {
      margin: 0;
    }

    #credentials .credentials-heading a {
      color: var(--purple, #713a96);
      font-size: .85rem;
      font-weight: 800;
      text-decoration: none;
      border: 1px solid #c5a3e680;
      border-radius: 100px;
      padding: .65rem 1.1rem;
      background: #ffffffaa;
      transition: .25s;
    }

    #credentials .credentials-heading a:hover {
      background: #f1e7fa;
      transform: translateY(-2px);
    }

    #credentials #certs {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: .75rem;
    align-items: stretch;
    }

    #credentials .credential-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    width: 100%;
    min-width: 0;
    padding: .8rem .6rem;
    border: 1px solid #eadcf3;
    border-radius: 14px;
    background: linear-gradient(145deg, #ffffff, #faf5ff);
    box-shadow: 0 4px 12px #35213f0a;
    color: var(--plum, #35213f);
    font: inherit;
    cursor: pointer;
    transition: transform .3s, box-shadow .3s, border-color .3s;
    }

    #credentials .credential-card:hover {
    transform: translateY(-3px);
    border-color: var(--lavender, #c5a3e6);
    box-shadow: 0 10px 20px #8c5cad26;
    }

    #credentials .credential-card:focus-visible,
    #credentials .credentials-heading a:focus-visible {
    outline: 3px solid var(--purple, #713a96);
    outline-offset: 3px;
    }

    #credentials .credential-image {
    display: grid;
    place-items: center;
    width: 85px;
    height: 85px;
    max-width: 100%;
    margin-bottom: .6rem;
    flex-shrink: 0;
    }

    #credentials .credential-image img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    }

    #credentials .credential-document {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: .35rem;
    color: var(--purple, #713a96);
    }

    #credentials .credential-document small {
    font-size: .65rem;
    font-weight: 700;
    }

    #credentials .credential-details {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    width: 100%;
    min-width: 0;
    }

    #credentials .credential-details h3 {
    font-family: var(--head, inherit);
    font-size: .82rem;
    line-height: 1.35;
    font-weight: 800;
    color: var(--plum, #35213f);
    margin: 0 0 .35rem;
    overflow-wrap: anywhere;
    }

    #credentials .credential-details p {
    color: var(--muted, #71657a);
    font-size: .72rem;
    margin: 0;
    }

    #credentials .credential-action {
    margin-top: auto;
    padding-top: .6rem;
    color: var(--purple, #713a96);
    font-size: .72rem;
    font-weight: 800;
    }

    #docModal .doc__view {
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    }

    #docModal .credential-pdf-view {
    display: block;
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    border: 0;
    background: #ffffff;
    }

    #docModal .credential-pdf-message {
      padding: 1rem;
      text-align: center;
      font-size: .85rem;
    }

    @media (max-width: 1100px) {
    #credentials #certs {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    }

    @media (max-width: 700px) {
    #credentials .credentials-top {
        grid-template-columns: 1fr;
        gap: 2rem;
    }

    #credentials #certs {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: .6rem;
    }

    #credentials .credential-image {
        width: 70px;
        height: 70px;
    }

    #credentials .credential-card {
        padding: .7rem .5rem;
    }

    #credentials .credential-details h3 {
        font-size: .78rem;
    }
    }

    @media (max-width: 480px) {
    #credentials #certs {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    }

    @media (prefers-reduced-motion: reduce) {
      #credentials .credential-card,
      #credentials .credentials-heading a {
        transition: none;
      }

      #credentials .credential-card:hover,
      #credentials .credentials-heading a:hover {
        transform: none;
      }
    }
  `;

  document.head.appendChild(styles);

  const documentIcon = () => {
    const icon = create("div", "credential-document");

    icon.innerHTML = `
      <svg
        width="42"
        height="42"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.3"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">
        <rect x="3" y="3" width="18" height="14" rx="2"/>
        <path d="M7 7h10M7 10h10M7 13h5"/>
        <circle cx="16" cy="16" r="3"/>
        <path d="M14 18.5V22l2-1.5 2 1.5v-3.5"/>
      </svg>
      <small>Certificate</small>
    `;

    return icon;
  };

  // Render original PNG badges.

  gallery.replaceChildren();

  S.certifications.forEach((c, index) => {
    const card = create("button", "credential-card");

    card.type = "button";
    card.dataset.doc = `cert:${index}`;

    card.setAttribute(
      "aria-label",
      `View credential: ${c.t}`
    );

    const visual = create("div", "credential-image");

    if (c.img) {
      const img = document.createElement("img");

      img.alt = `${c.t} badge`;
      img.loading = "lazy";

      img.addEventListener("error", () => {
        if (
          c.originalImage &&
          img.getAttribute("src") !== c.originalImage
        ) {
          img.src = c.originalImage;
          return;
        }

        visual.replaceChildren(
          create(
            "small",
            "credential-document",
            "Badge image unavailable"
          )
        );

        console.warn("Badge unavailable:", c.img);
      });

      img.src = c.img;

      visual.appendChild(img);

    } else {
      visual.appendChild(documentIcon());
    }

    const details = create(
      "div",
      "credential-details"
    );

    details.append(
      create("h3", "", c.t),
      create("p", "", c.issuer || c.s),
      create(
        "span",
        "credential-action",
        "View credential ↗"
      )
    );

    card.append(visual, details);
    gallery.appendChild(card);
  });

  gallery.dataset.ready = "true";

  // Find the actual PDF without renaming files.

  const pdfCache = new Map();

  const resolvePDF = async c => {
    const candidates = unique([
      c.pdf,
      ...(c.pdfPaths || [])
    ]);

    if (!candidates.length) return "";

    if (pdfCache.has(c.t)) {
      return pdfCache.get(c.t);
    }

    for (const path of candidates) {
      try {
        const response = await fetch(
          encodeURI(path),
          {
            method: "HEAD",
            cache: "no-cache"
          }
        );

        const type =
          response.headers.get("content-type") || "";

        if (
          response.ok &&
          /application\/pdf/i.test(type)
        ) {
          pdfCache.set(c.t, path);
          c.pdf = path;

          return path;
        }

      } catch (error) {
        console.warn(
          "Unable to check certificate:",
          path
        );
      }
    }

    return "";
  };

  let activeRequest = 0;

  // Preserve the existing document modal and close behavior.

  gallery.addEventListener("click", async event => {
    const card = event.target.closest("[data-doc]");

    if (!card || !gallery.contains(card)) return;

    if (typeof window.openDoc !== "function") {
      console.error("Existing document viewer unavailable.");
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const index = Number(
      card.dataset.doc.split(":")[1]
    );

    const c = S.certifications[index];

    if (!c) return;

    const request = ++activeRequest;

    const action = card.querySelector(
      ".credential-action"
    );

    if (action) {
      action.textContent = "Opening credential...";
    }

    const pdf = await resolvePDF(c);

    if (action) {
      action.textContent = "View credential ↗";
    }

    if (request !== activeRequest) return;

    // Open the original portfolio modal.

    window.openDoc({
      ...c,
      pdf: pdf ? encodeURI(pdf) : "",
      kind: "cert"
    });

    const body = document.getElementById("docBody");

    if (!body) return;

    if (pdf) {
      const view = body.querySelector(".doc__view");

      if (view) {
        const frame = view.querySelector("iframe") ||
          document.createElement("iframe");

        frame.classList.add("credential-pdf-view");

        frame.title = c.t;

        frame.src =
          encodeURI(pdf) +
          "#toolbar=1&navpanes=0&view=Fit";

        if (!frame.parentElement) {
          view.prepend(frame);
        }
      }

      const link = create(
        "a",
        "btn btn--plum btn--sm",
        "Open PDF in new tab ↗"
      );

      link.href = encodeURI(pdf);
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const actions = body.querySelector(
        ".doc__info .row"
      );

      if (actions) {
        actions.appendChild(link);
      } else {
        body.appendChild(link);
      }

    } else if (c.pdf || c.pdfPaths?.length) {
      const message = body.querySelector(
        ".doc__badge p"
      );

      if (message) {
        message.textContent = c.credly
          ? "PDF unavailable. Verify this credential using Credly."
          : "Certificate PDF not found. Check the assets/certificates folder.";
      }

      console.warn(
        "Certificate PDF not found:",
        c.t,
        c.pdfPaths || c.pdf
      );
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      activeRequest++;
    }
  });

  document.addEventListener("click", event => {
    if (
      event.target.closest("[data-close]") ||
      event.target.classList.contains("modal")
    ) {
      activeRequest++;
    }
  });

  console.log(
    "Certification gallery loaded:",
    S.certifications.length,
    "credentials"
  );
})();
