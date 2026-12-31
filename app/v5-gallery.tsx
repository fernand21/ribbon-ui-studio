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
  },
  {
    "file": "v5-classic-userforms.png",
    "width": 1180,
    "height": 771,
    "title": {
      "es": "Diseñador visual de UserForms clásicos",
      "en": "Classic UserForm visual designer"
    },
    "description": {
      "es": "Un formulario de muestra con campos, botones, paleta de controles y panel de propiedades.",
      "en": "A sample form with fields, buttons, a controls palette, and a property inspector."
    },
    "section": {
      "es": "userforms",
      "en": "classicforms"
    }
  },
  {
    "file": "v5-project-settings.png",
    "width": 900,
    "height": 660,
    "title": {
      "es": "Configuración del proyecto y compilación",
      "en": "Project properties and build settings"
    },
    "description": {
      "es": "Edita los datos del proyecto y revisa el destino de Office, el perfil y la carpeta de salida.",
      "en": "Edit project metadata and review the Office target, build profile, and output folder."
    },
    "section": {
      "es": "build",
      "en": "build"
    }
  }
];

// Homepage uses the new, uncropped promotional gallery. The tutorial retains
// its original screenshots and exact chapter references.
const homeShots: Shot[] = [
  { ...shots[0], file: "v5-gallery-workspace.png", width: 1383, height: 821 },
  { ...shots[1], file: "v5-gallery-ribbon.png", width: 1465, height: 880 },
  { ...shots[2], file: "v5-gallery-classic-userforms.png", width: 1573, height: 1028 },
  {
    file: "v5-gallery-modern-forms.png", width: 1467, height: 955,
    title: { es: "Modern Forms", en: "Modern Forms" },
    description: { es: "Diseñador visual y runtime de formularios modernos, disponible en la edición PRO.", en: "Visual designer and runtime for modern forms, available in the PRO edition." },
    section: { es: "modern", en: "modernforms" }, pro: true
  },
  shots[3]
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
        {(inGuide ? shots : homeShots).map(shot => {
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
      <aside className="v5-tour-pro">
        <span className="v5-tour-tag is-pro">PRO</span>
        <h3>Modern Forms</h3>
        <p>{es ? "Un diseñador y un runtime separados de los UserForms clásicos. En modo proyecto, se usa con complementos Excel XLAM y Ribbon 2010 o posterior." : "A designer and runtime separate from classic UserForms. In Project Mode, it is used with Excel XLAM add-ins and Ribbon 2010 or later."}</p>
        <a className="v5-text-link" href={`${guide}#${es ? "modern" : "modernforms"}`}>{es ? "Leer el flujo de Modern Forms" : "Read the Modern Forms workflow"} <span aria-hidden="true">→</span></a>
        {" · "}
        <a className="v5-text-link" href={`${siteBase}/docs/#v4-documentation`}>{es ? "Ver capturas históricas de v4" : "See historical v4 screenshots"}</a>
      </aside>
    </section>
  );
}
