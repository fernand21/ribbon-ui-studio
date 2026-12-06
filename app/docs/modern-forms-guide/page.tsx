"use client";

import { useEffect, useState } from "react";
const siteBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const codeForm = "Public Sub OpenCustomerForm(control As IRibbonControl)\n    Dim frm As frmCustomer\n    Set frm = New frmCustomer\n\n    frm.btnSave.Text = \"Guardar cliente\"\n    frm.txtName.Text = \"Ana\"\n    frm.chkActive.Value = True\n    frm.cmbDepartment.SelectedIndex = 1\n\n    frm.Show\n    If Not frm.Accepted Then Exit Sub\n\n    Debug.Print frm.txtName.Text\n    Debug.Print frm.cmbDepartment.Value\n    Debug.Print frm.chkActive.Value\nEnd Sub";
const codeClick = "Private Sub btnSave_Click()\n    If Not Me.Accepted Then Exit Sub\n    MsgBox \"Cliente: \" & Me.txtName.Text & vbCrLf & _\n           \"Departamento: \" & CStr(Me.cmbDepartment.Value)\nEnd Sub";
const codeJson = "Dim resultJson As String\nresultJson = OER_ShowModernForm_frmCustomer()\nIf OER_ModernFormAccepted(resultJson) Then\n    Debug.Print OER_ModernFormValue(resultJson, \"txtName\")\n    Debug.Print OER_ModernFormAction(resultJson)\nEnd If";
const codePatch = "' runtime: puente COM ya instanciado; sessionId: sesión abierta.\nruntime.ApplyLivePatch sessionId, \"lblStatus\", _\n    \"{\"\"Text\"\":\"\"Validado\"\"}\"";
const controlRows = [
  [
    "Button",
    "Text → texto del botón; Action → aceptar o cancelar.",
    "Text → button caption; Action → accept or cancel.",
    "Cambia `.Text` antes de `.Show`; el botón que cierra el formulario llama a su `_Click`.",
    "Set `.Text` before `.Show`; a button that closes the form calls its `_Click` handler."
  ],
  [
    "TextBox",
    "Label identifica el campo, Hint text es la ayuda e Initial value es el valor inicial.",
    "Label identifies the field, Hint text is the placeholder, and Initial value is its starting value.",
    "`.Text` o `.Value` para leer el texto. El modo contraseña solo lo oculta en pantalla; no registres el valor devuelto.",
    "Use `.Text` or `.Value` to read it. Password mode only masks the display; do not log the returned value."
  ],
  [
    "ComboBox / ListBox",
    "Options: una opción por línea.",
    "Options: one item per line.",
    "`.Value` devuelve el texto elegido; `.SelectedIndex` empieza en 0. Comprueba si hay selección antes de usar un ListBox.",
    "`.Value` is the selected text; `.SelectedIndex` starts at 0. Check for a selection before using a ListBox."
  ],
  [
    "CheckBox / RadioButton",
    "Text es la etiqueta; Initial value define el estado.",
    "Text is the caption; Initial value sets the starting state.",
    "Lee o establece `.Value` con `True` o `False`. `.Text` es la etiqueta, no el estado.",
    "Read or set `.Value` with `True` or `False`. `.Text` is the caption, not the checked state."
  ],
  [
    "Date / Calendar",
    "Date selecciona una fecha. Calendar admite selección simple o de rango.",
    "Date selects a single date. Calendar supports single-date and range modes.",
    "`.Value` devuelve texto `dd/MM/yyyy`. Si es un rango, devuelve `dd/MM/yyyy - dd/MM/yyyy`.",
    "`.Value` returns `dd/MM/yyyy` text, or `dd/MM/yyyy - dd/MM/yyyy` for a range."
  ],
  [
    "File",
    "Mode elige archivo o carpeta. Configura Filter y Button text cuando corresponda.",
    "Mode selects a file or folder. Set Filter and Button text as appropriate.",
    "`.Value` devuelve la ruta seleccionada, no el contenido del archivo.",
    "`.Value` returns the selected path, not the file contents."
  ],
  [
    "Label / Image / GroupBox",
    "Usa Text para el texto, la imagen del diseñador o Parent para asignar los hijos al grupo.",
    "Set Text, pick an image in the designer, or use Parent to put children inside the group.",
    "Label muestra texto, Image muestra una imagen y GroupBox organiza controles; no son campos de entrada.",
    "Label displays text, Image displays a picture, and GroupBox organizes controls; none is an input field."
  ],
  [
    "ToggleButton",
    "Permite configurar el texto visible.",
    "Set its visible caption.",
    "En el runtime de v5 revisado se devuelve el texto; no lo uses como interruptor booleano ni para `_Click` de VBA. Usa CheckBox para un sí/no.",
    "The reviewed v5 runtime returns its caption. Do not rely on it as a Boolean switch or VBA `_Click` source. Use CheckBox for yes/no."
  ]
];
const styles: Record<string, React.CSSProperties> = {
 page:{maxWidth:980,margin:"0 auto",padding:"42px 22px 96px",lineHeight:1.7,color:"#e2e8f0"},
 card:{background:"#172337",border:"1px solid #334155",borderRadius:14,padding:24,margin:"22px 0"},
 code:{display:"block",overflowX:"auto",whiteSpace:"pre",background:"#0b1220",padding:18,borderRadius:10,fontSize:13,lineHeight:1.6,color:"#a7f3d0"},
 muted:{color:"#a8b7cb"}, link:{color:"#67e8f9"}, h2:{marginTop:38,marginBottom:12,fontSize:25,fontWeight:700}
};
export default function ModernFormsGuide(){
 const [lang,setLang]=useState<"es"|"en">("es");
 useEffect(() => { if (new URLSearchParams(window.location.search).get("lang") === "en") setLang("en"); }, []);
 const es=lang==="es";
 return <main style={{minHeight:"100vh",background:"#0b1423"}}>
  <div style={styles.page}>
   <nav><a style={styles.link} href={`${siteBase}/docs/v5/`}>{es?"← Manual principal":"← Main documentation"}</a></nav>
   <div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",flexWrap:"wrap",marginTop:20}}>
    <span style={{color:"#67e8f9",fontWeight:700}}>Ribbon UI Studio · Modern Forms · PRO</span>
    <label>{es?"Idioma":"Language"} <select value={lang} onChange={e=>setLang(e.target.value as "es"|"en")} style={{background:"#172337",color:"white",padding:8,borderRadius:8}}><option value="es">Español</option><option value="en">English</option></select></label>
   </div>
   <h1 style={{fontSize:38,lineHeight:1.2,marginTop:16}}>{es?"API de Modern Forms: controles, valores y eventos":"Modern Forms API: controls, values, and events"}</h1>
   <p style={styles.muted}>{es?"Guía práctica basada en los procedimientos VBA que genera Ribbon UI Studio. No confundir con los UserForms clásicos de VBA.":"Practical guide based on VBA procedures generated by Ribbon UI Studio. Modern Forms are not classic VBA UserForms."}</p>
   <section style={styles.card}>
    <h2 style={{...styles.h2,marginTop:0}}>{es?"Antes de comenzar":"Before you start"}</h2>
    <p>{es?"Modern Forms es una función PRO. Usa un runtime WPF sobre .NET Framework 4.8, activado mediante COM desde el VBA del complemento. Para distribuirlo a otros equipos usa el EXE/MSI generado: copiar solamente un .xlam, .dotm o .ppam no registra el componente.":"Modern Forms is a PRO feature. It uses a .NET Framework 4.8 WPF runtime activated through COM from add-in VBA. For other computers, distribute through the generated EXE/MSI: copying an .xlam, .dotm or .ppam alone does not register the component."}</p>
    <p><strong>{es?"Importante":"Important"}:</strong> {es?"La ofuscación o exportación de un archivo por separado NO instala Modern Forms. Los UserForms clásicos sí pueden utilizarse sin este runtime.":"Obfuscating or exporting a standalone Office file does NOT install Modern Forms. Classic UserForms do not need this runtime."}</p>
   </section>

   <nav aria-label={es?"Índice de Modern Forms":"Modern Forms contents"} style={{display:"flex",gap:16,flexWrap:"wrap",margin:"18px 0"}}>
    <a style={styles.link} href="#disenador">{es?"Diseñador":"Designer"}</a><a style={styles.link} href="#vba">{es?"Ejemplo VBA":"VBA example"}</a><a style={styles.link} href="#click">Click</a><a style={styles.link} href="#combobox">ComboBox</a><a style={styles.link} href="#controles">{es?"Controles":"Controls"}</a><a style={styles.link} href="#avanzado">{es?"API avanzada":"Advanced API"}</a>
   </nav>
   <h2 id="disenador" style={styles.h2}>{es?"1. Cambia los valores predeterminados en el diseñador":"1. Change the defaults in the designer"}</h2>
   <ol>
    <li>{es?"En un proyecto PRO, crea un complemento Excel XLAM con Ribbon 2010+ y abre Modern Forms desde el árbol del proyecto. Crea un formulario con Name igual a frmCustomer.":"In a PRO project, create an Excel XLAM add-in with Ribbon 2010+ and open Modern Forms from the project tree. Create a form with Name set to frmCustomer."}</li>
    <li>{es?"En el lienzo selecciona el Button. En Properties pon Id = btnSave, Text = Guardar y Action = Accept and return values. Agrega btnCancel con Action = Cancel and close.":"Select the Button on the canvas. In Properties set Id = btnSave, Text = Save, and Action = Accept and return values. Add btnCancel with Action = Cancel and close."}</li>
    <li>{es?"Para el TextBox usa Id = txtName, Label = Nombre, Hint text = Escribe tu nombre e Initial value = Ana. Hint text es una pista visual, no el valor del campo.":"For the TextBox use Id = txtName, Label = Name, Hint text = Enter your name, and Initial value = Ana. Hint text is visual guidance, not the field value."}</li>
    <li>{es?"Agrega un CheckBox chkActive y un ComboBox cmbDepartment; escribe Ventas y Soporte, uno por línea en Options. Usa Preview para revisar el diseño y Save to project para guardar y generar las clases VBA.":"Add a CheckBox chkActive and a ComboBox cmbDepartment; put Sales and Support on separate lines in Options. Use Preview to check the design and Save to project to save and generate the VBA classes."}</li>
   </ol>
   <h2 id="vba" style={styles.h2}>{es?"2. Cambia los controles desde VBA antes de abrir":"2. Change controls from VBA before opening"}</h2>
   <p>{es?"El diseñador guarda los valores predeterminados. Las asignaciones en VBA solo cambian esa instancia. En un módulo estándar agrega este callback y asígnalo al onAction de un botón en Ribbon Designer. El frm del ejemplo es la clase generada, no un UserForm clásico.":"The designer saves the defaults. VBA assignments apply only to that instance. Add this callback to a standard module, then set a Ribbon Designer button’s onAction to it. The example uses the generated form class, not a classic UserForm."}</p>
   <pre style={styles.code}><code>{codeForm}</code></pre>
   <p>{es?"El botón dirá «Guardar cliente», el TextBox empezará en «Ana», el CheckBox estará marcado y el ComboBox seleccionará la segunda opción. También puedes establecer .Visible o .Enabled antes de .Show.":"The button will say “Guardar cliente”, the TextBox starts with “Ana”, the CheckBox is checked, and the ComboBox selects its second item. You can also set .Visible or .Enabled before .Show."}</p>
   <section id="click" style={styles.card}>
    <h2 style={{...styles.h2,marginTop:0}}>{es?"3. Qué hace el evento Click":"3. What the Click event does"}</h2>
    <p>{es?"En la clase frmCustomer, busca Private Sub btnSave_Click() y edita solo el cuerpo. No le agregues parámetros ni pegues una segunda Sub con el mismo nombre.":"In the frmCustomer class, find Private Sub btnSave_Click() and edit only its body. Do not add parameters or paste a second Sub with the same name."}</p>
    <pre style={styles.code}><code>{codeClick}</code></pre>
    <p>{es?"Con .Show, Guardar valida los campos obligatorios, cierra la ventana y sincroniza los valores. Luego ejecuta btnSave_Click y devuelve el control al código que llamó .Show. Cancelar cierra sin aceptar ni ejecutar el Click de Guardar. No dupliques la misma acción en la clase y en OERF_frmCustomer: .Show también llama al despachador del módulo.":"With .Show, Save validates required fields, closes the window, and synchronizes the values. It then runs btnSave_Click and returns to the caller. Cancel closes without accepting or running Save’s Click. Do not duplicate the same action in the class and in OERF_frmCustomer: .Show also calls that module’s dispatcher."}</p>
   </section>
   <section id="combobox" style={styles.card}>
    <h2 style={{...styles.h2,marginTop:0}}>{es?"ComboBox y ListBox: cómo llenar la lista":"ComboBox and ListBox: how to fill the list"}</h2>
    <ol>
     <li>{es?"Selecciona el control en el lienzo. En Properties → Options escribe cada opción en una línea. Guarda con Save to project.":"Select the control on the canvas. In Properties → Options, put each option on its own line. Save with Save to project."}</li>
     <li>{es?"Con Ventas y Soporte en ese orden, .SelectedIndex = 0 selecciona Ventas y .SelectedIndex = 1 selecciona Soporte. Establécelo antes de .Show.":"With Sales and Support in that order, .SelectedIndex = 0 selects Sales and .SelectedIndex = 1 selects Support. Set it before .Show."}</li>
     <li>{es?"Después de aceptar, lee frm.cmbDepartment.Value para obtener el texto. En un ListBox sin selección, comprueba que .SelectedIndex sea mayor o igual a 0 antes de leer el valor.":"After accepting, read frm.cmbDepartment.Value for the selected text. For a ListBox, check that .SelectedIndex is at least 0 before reading the value."}</li>
    </ol>
    <p>{es?"En v5.0.0, la lista de opciones forma parte del diseño. La clase VBA generada no tiene AddItem ni una propiedad Items editable. SelectedIndex cambia la selección, no el contenido de la lista.":"In v5.0.0 the list of options is part of the design. The generated VBA class has no AddItem or writable Items property. SelectedIndex changes the selection, not the list contents."}</p>
   </section>
   <h2 id="controles" style={styles.h2}>{es?"4. Qué leer o cambiar en cada control":"4. What to read or change on each control"}</h2>
   <dl style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,285px),1fr))",gap:12}}>
    {controlRows.map(([name,designEs,designEn,apiEs,apiEn])=><div key={name} style={{...styles.card,margin:0,padding:16}}><dt><strong>{name}</strong></dt><dd style={{marginTop:6}}>{es?designEs:designEn}</dd><dd style={{...styles.muted,marginTop:8}}>{es?apiEs:apiEn}</dd></div>)}
   </dl>
   <h2 id="avanzado" style={styles.h2}>{es?"5. Otras formas de usar la API":"5. Other ways to use the API"}</h2>
   <p>{es?"Usa la clase y .Show para el trabajo normal. Si ya trabajas con módulos generados, OER_OpenModernForm_frmCustomer abre y despacha el evento del módulo. OER_ShowModernForm_frmCustomer devuelve JSON sin despachar el Click. Conserva la firma que ya tenga tu handler: no le agregues resultJson suponiendo que siempre lo recibe.":"Use the class and .Show for normal work. When using generated modules, OER_OpenModernForm_frmCustomer opens and dispatches the module event. OER_ShowModernForm_frmCustomer returns JSON without dispatching Click. Keep your handler’s existing signature; do not add resultJson assuming it is always passed."}</p>
   <pre style={styles.code}><code>{codeJson}</code></pre>
   <details style={styles.card}>
    <summary>{es?"Avanzado: cambiar un control con la ventana abierta":"Advanced: update a control while the window is open"}</summary>
    <p>{es?"Cambiar .Text en la clase no modifica una ventana ya abierta. El puente COM expone otra API: BeginLiveForm inicia una sesión, ReadLiveEvent lee eventos, ApplyLivePatch aplica cambios puntuales y EndLiveForm cierra la sesión. Se usa por separado y no se activa con el botón de aceptar normal del diseñador. En el ejemplo del runtime, el evento Button.Click en vivo usa Action = event, que no está en el selector normal del diseñador revisado.":"Changing the class’s .Text does not update an already-open window. The COM bridge exposes a separate API: BeginLiveForm opens a session, ReadLiveEvent reads events, ApplyLivePatch changes individual controls, and EndLiveForm closes the session. It is separate from the designer’s normal accept button. The runtime sample uses Action = event for live Button.Click, which is not in the reviewed designer’s normal picker."}</p>
    <pre style={styles.code}><code>{codePatch}</code></pre>
    <p>{es?"Text en un parche se admite para Label, Button y TextBox de texto normal; Value para TextBox de texto normal y CheckBox; SelectedIndex solo para ComboBox. No todas las propiedades válidas antes de .Show se pueden cambiar en vivo.":"Live patches support Text for Label, Button and plain TextBox; Value for plain TextBox and CheckBox; and SelectedIndex only for ComboBox. Not every property available before .Show can be patched live."}</p>
   </details>
   <h2 style={styles.h2}>{es?"6. Modern Message: cuadros de mensaje modernos":"6. Modern Message: modern message dialogs"}</h2>
   <p>{es?"Al guardar un proyecto con Modern Forms, Ribbon UI Studio genera el módulo OERModernMessages y agrega el formulario frmMessageDialog. Desde un módulo VBA puedes usar OER_ModernMsgBox con una firma compatible con MsgBox: mensaje, botones/icono y título. El cuadro moderno depende del mismo runtime COM; el módulo generado puede recurrir a un mensaje nativo si falla la activación, según su implementación.":"When saving a project with Modern Forms, Ribbon UI Studio generates OERModernMessages and frmMessageDialog. In a VBA module, call OER_ModernMsgBox using MsgBox-compatible arguments: prompt, buttons/icon and title. The modern dialog uses the same COM runtime; the generated helper may fall back to a native message when activation fails, depending on its implementation."}</p>
   <code style={styles.code}>{`Public Sub NotifyCustomer(control As IRibbonControl)
    OER_ModernMsgBox "Customer saved successfully", vbInformation, "Customers"
End Sub

Public Sub ConfirmDelete()
    Dim answer As VbMsgBoxResult
    answer = OER_ModernMsgBox("Delete selected customer?", vbYesNo Or vbQuestion, "Confirm")
    If answer = vbYes Then
        ' Add your delete logic here.
    End If
End Sub`}</code>
   <p style={styles.muted}>{es?"Ejemplo de uso: el callback NotifyCustomer se asigna al atributo onAction de un botón Ribbon. Antes de copiar el ejemplo de confirmación, verifica que la versión de OER_ModernMsgBox generada en tu archivo devuelve un VbMsgBoxResult (o tipo compatible); la firma concreta del módulo generado prevalece sobre este ejemplo.":"Usage: assign NotifyCustomer as the onAction callback of a Ribbon button. Before using the confirmation example, verify the OER_ModernMsgBox version generated in your file returns VbMsgBoxResult (or a compatible type); the generated module signature is authoritative."}</p>
   <h2 style={styles.h2}>{es?"7. Distribución e instalación":"7. Deployment and installation"}</h2>
   <ol>
    <li>{es?"Guarda el complemento y comprueba el módulo OERModernFormsBootstrap.":"Save the add-in and check the OERModernFormsBootstrap module."}</li>
    <li>{es?"Genera el instalador EXE/MSI con el flujo InstallerLab de Ribbon UI Studio.":"Generate the EXE/MSI installer through Ribbon UI Studio's InstallerLab workflow."}</li>
    <li>{es?"Instala el paquete en el equipo de destino; el instalador debe copiar OfficeEditor.ModernForms.dll y crear el registro COM HKCU por complemento.":"Install the package on the target PC; the installer must copy OfficeEditor.ModernForms.dll and register per-add-in HKCU COM entries."}</li>
    <li>{es?"Abre Office, pulsa el botón Ribbon y verifica el formulario, sus eventos, cierre y reapertura.":"Open Office, click the Ribbon button, and verify the form, events, closing and reopening."}</li>
   </ol>
   <section style={styles.card}><h2 style={{...styles.h2,marginTop:0}}>{es?"Solución de problemas":"Troubleshooting"}</h2>
    <p><strong>ActiveX component can't create object</strong> / <strong>{es?"El componente ActiveX no puede crear el objeto":"ActiveX component cannot create object"}</strong></p>
    <p>{es?"Esto suele indicar que CreateObject no pudo activar el ProgID específico del complemento. Comprueba que se instaló el EXE/MSI correcto, que existe el registro HKCU de la arquitectura de Office y que el CodeBase apunta al archivo DLL existente. No basta con abrir el DOTM/XLAM/PPAM directamente.":"This commonly means CreateObject could not activate the add-in-specific ProgID. Check that the correct EXE/MSI was installed, that the proper HKCU COM entry exists for the Office bitness, and that CodeBase points to the DLL. Opening the DOTM/XLAM/PPAM directly is not sufficient."}</p>
    <p>{es?"Si la pestaña Ribbon se ve pero no aparece el formulario, verifica el callback, el nombre del form, el bootstrap generado y el registro COM. Una compilación exitosa no demuestra activación COM en Office.":"If the Ribbon tab appears but the form does not, verify callback naming, form identity, generated bootstrap, and COM registration. A successful build alone does not prove Office COM activation."}</p>
   </section>
   <p style={styles.muted}>{es?"Alcance: ejemplos de código basados en las rutinas de generación del proyecto; la activación real debe comprobarse en una instalación de prueba.":"Scope: code examples are based on the project's generator routines; real activation must be verified in a test installation."}</p>
   <a style={styles.link} href={`${siteBase}/docs/v5/`}>{es?"Volver al manual principal":"Back to main manual"}</a>
  </div>
 </main>;
}
