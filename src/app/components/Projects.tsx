import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, X } from "lucide-react";

export const projects = [
  {
    number: "01",
    title: "Back Office Portal",
    category: "Website redesign",
    year: "2024",
    preview: "/assets/bop.png",
    description:
      "A calm mobile healthcare experience focused on making everyday care easier to navigate.",
    role: "Product redesign and UI development",
  },
  {
    number: "02",
    title: "Customer Portal",
    category: "Mobile Application",
    year: "2024",
    preview: "/assets/cp-app.png",
    description:
      "A calm mobile healthcare experience focused on making everyday care easier to navigate.",
    role: "Product design and UI development",
  },
  {
    number: "03",
    title: "My Internet Support",
    category: "Website redesign",
    year: "2024",
    preview: "/assets/my-internet-support.png",
    description:
      "A calm mobile healthcare experience focused on making everyday care easier to navigate.",
    role: "Website design and UI development",
  },
  {
    number: "04",
    title: "e-Angkat",
    category: "Mobile application",
    year: "2021",
    preview: "/assets/pulse-health-preview2.png",
    description:
      "A calm mobile healthcare experience focused on making everyday care easier to navigate.",
    role: "Product design and UI development",
  },
  {
    number: "05",
    title: "Beagle Tracking Solutions",
    category: "Website design",
    year: "2021",
    preview: "/assets/common-ground-preview2.png",
    description:
      "A warm, editorial storefront for considered homeware and everyday objects.",
    role: "Website design and UI development",
  },
  {
    number: "06",
    title: "iMove",
    category: "Dashboard design",
    year: "2019",
    preview: "/assets/north-studio-preview2.png",
    description: "",
    role: "Dashboard design and UI development",
  },
];

export default function Projects() {
  const previewRef = useRef<HTMLDivElement>(null);
  const moveXRef = useRef<((value: number) => void) | null>(null);
  const moveYRef = useRef<((value: number) => void) | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeProject, setActiveProject] = useState<
    (typeof projects)[number] | null
  >(null);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject && !dialog.open) dialog.showModal();
    if (!selectedProject && dialog.open) dialog.close();
  }, [selectedProject]);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    const ctx = gsap.context(() => {
      moveXRef.current = gsap.quickTo(preview, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      moveYRef.current = gsap.quickTo(preview, "y", {
        duration: 0.45,
        ease: "power3.out",
      });
    });

    return () => {
      ctx.revert();
      moveXRef.current = null;
      moveYRef.current = null;
    };
  }, []);

  const positionPreview = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const previewWidth = 300;
    const previewHeight = 230;
    const x = Math.min(
      Math.max(event.clientX + 24, 16),
      Math.max(16, window.innerWidth - previewWidth - 16),
    );
    const y = Math.min(
      Math.max(event.clientY - previewHeight / 2, 16),
      Math.max(16, window.innerHeight - previewHeight - 16),
    );
    moveXRef.current?.(x);
    moveYRef.current?.(y);
  };

  const showPreview = (
    event: ReactPointerEvent<HTMLButtonElement>,
    project: (typeof projects)[number],
  ) => {
    if (event.pointerType === "touch") return;
    setActiveProject(project);
    positionPreview(event);
    gsap.to(previewRef.current, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const hidePreview = () => {
    setActiveProject(null);
    gsap.to(previewRef.current, {
      autoAlpha: 0,
      scale: 0.94,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const openProject = (project: (typeof projects)[number]) => {
    setActiveProject(null);
    gsap.to(previewRef.current, {
      autoAlpha: 0,
      scale: 0.94,
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
    setSelectedProject(project);
  };

  const closeProject = () => setSelectedProject(null);

  return (
    <>
      <section
        className="portfolio-panel work-section section-reveal"
        id="work"
      >
        <div className="section-content work-content">
          <div className="work-heading">
            <div>
              <p className="eyebrow">Selected projects</p>
              <h3>
                Work<span>.</span>
              </h3>
            </div>
            <span className="work-heading-note">
              A selection of recent work
            </span>
          </div>
          <div className="work-list">
            {projects.map((project) => (
              <button
                type="button"
                className="work-row"
                key={project.title}
                aria-haspopup="dialog"
                onClick={() => openProject(project)}
                onPointerEnter={(event) => showPreview(event, project)}
                onPointerMove={positionPreview}
                onPointerLeave={hidePreview}
              >
                <span className="work-index">{project.number}</span>
                <span className="work-title">
                  <strong>{project.title}</strong>
                  <span className="work-inline-meta">
                    {project.category} · {project.year}
                  </span>
                </span>
                <span className="work-category">{project.category}</span>
                <span className="work-year">{project.year}</span>
                <ArrowUpRight className="work-arrow" size={22} />
              </button>
            ))}
          </div>
        </div>
      </section>
      <div
        className="work-preview"
        ref={previewRef}
        aria-hidden="true"
        data-project={activeProject?.title}
      >
        <img
          src={activeProject?.preview ?? projects[0].preview}
          alt=""
          draggable="false"
        />
      </div>
      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        aria-describedby="project-dialog-description"
        onCancel={closeProject}
        onClose={closeProject}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeProject();
        }}
      >
        <button
          type="button"
          className="project-dialog-close"
          aria-label="Close project details"
          onClick={closeProject}
        >
          <X size={20} />
        </button>
        {selectedProject && (
          <div className="project-dialog-layout">
            <div className="project-dialog-image">
              <img
                src={selectedProject.preview}
                alt={`${selectedProject.title} project preview`}
              />
            </div>
            <div className="project-dialog-content">
              <p className="eyebrow">Project {selectedProject.number}</p>
              <h2 id="project-dialog-title">{selectedProject.title}</h2>
              <p id="project-dialog-description">
                {selectedProject.description}
              </p>
              <dl className="project-dialog-details">
                <div>
                  <dt>Category</dt>
                  <dd>{selectedProject.category}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{selectedProject.year}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{selectedProject.role}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
