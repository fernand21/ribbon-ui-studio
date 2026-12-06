type Language = "en" | "es";
type Text = Record<Language, string>;
type Shot = { file: string; width: number; height: number; title: Text; description: Text; section: Text; pro?: boolean };

const shots: Shot[] = [
  {
    "file": "workspace.png",
    "width": 1383,
    "height": 821,
    "title": {
      "es": "Explorador del proyecto y editor RibbonX",
      "en": "Project Explorer and RibbonX editor"
    },
    "description": {
      "es": "Recorre la cinta, módulos VBA, formularios y recursos sin salir del espacio de trabajo.",
      "en": "Navigate the Ribbon, VBA modules, forms, and resources from one workspace."
    },
    "section": {
      "es": "proyecto",
      "en": "workflow"
    }
  },
  {
    "file": "ribbon-designer.png",
    "width": 1180,
    "height": 711,
    "title": {
      "es": "Diseñador visual de Ribbon",
      "en": "Visual Ribbon Designer"
    },
    "description": {
      "es": "Añade una pestaña, un grupo y un botón para practicar con un proyecto de Excel.",
      "en": "Add a tab, a group and a button to practice with an Excel project."
    },
    "section": {
      "es": "ribbon",
      "en": "ribbon"
    }
  }
];

export function V5Gallery({ language, siteBase, inGuide = false }: { language: Language; siteBase: string; inGuide?: boolean }) {
  const es = language === "es";
  const guide = inGuide ? "" : `${siteBase}/docs/v5/${es ? "" : "?lang=en"}`;
  return (
    <section className="v5-tour" id={inGuide ? "visual-tour" : "screenshots"} aria-labelledby="v5-tour-heading">
      <header>
        <p className="eyebrow">{es ? "Capturas reales · Ribbon UI Studio 5" : "Product screenshots · Ribbon UI Studio 5"}</p>
        <h2 id="v5-tour-heading">{es ? "Recorre el IDE por dentro" : "Look inside the IDE"}</h2>
        <p>{es ? "Ejemplos capturados dentro del programa. Abre cualquier imagen para verla a tamaño completo o sigue el capítulo de la guía." : "Examples captured in the actual application. Open an image at full size or follow the related chapter in the guide."}</p>
      </header>
      <div className="v5-tour-grid">
        {shots.map(shot => {
          const image = `${siteBase}/screenshots/v5/${shot.file}`;
          return (
            <article className="v5-tour-card" key={shot.file}>
              <a className="v5-tour-image" href={image} aria-label={es ? `Ampliar: ${shot.title.es}` : `Enlarge: ${shot.title.en}`}>
                <img src={image} alt={shot.title[language]} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
              </a>
              <div className="v5-tour-copy">
                <span className={shot.pro ? "v5-tour-tag is-pro" : "v5-tour-tag"}>{shot.pro ? "PRO" : "IDE v5"}</span>
                <h3>{shot.title[language]}</h3>
                <p>{shot.description[language]}</p>
                <a className="v5-text-link" href={`${guide}#${shot.section[language]}`}>{es ? "Ver en la guía" : "Read the guide"} <span aria-hidden="true">→</span></a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
