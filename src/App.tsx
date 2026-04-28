/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Building2, 
  MapPin, 
  Linkedin, 
  TrendingUp, 
  Cpu, 
  Layers, 
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Mail,
  Phone
} from "lucide-react";

export default function App() {
  const [activeView, setActiveView] = React.useState<"personal" | "corporate">("personal");

  const personalProfile = {
    name: "Javier Ignacio Nef Ducci",
    tagline: "Digitalización, Tecnología y Desarrollo de Negocio | Operación | Go-to-Market",
    contacts: [
      { icon: <Mail size={14} />, label: "jnefducci@gmail.com" },
      { icon: <Building2 size={14} />, label: "javier.nef@vuen.ai" },
      { icon: <Phone size={14} />, label: "+56 9 8766 7543" },
      { icon: <MapPin size={14} />, label: "Santiago, Chile" }
    ],
    summary: "Profesional con más de 6 años integrando tecnología, operación y desarrollo de negocio. Evolucioné de roles técnicos a liderazgo estratégico, marketing y ventas B2B. Especializado en digitalización, simulación 3D e infraestructura GPU para industrias críticas.",
    experience: [
      {
        company: "MGP: Marketing Growth Partners",
        role: "Strategic Partnership Lead",
        period: "Mayo 2025 – Actualidad",
        points: [
          "Aceleración comercial de showrooms digitales y experiencias inmersivas.",
          "Desarrollo de propuestas B2B y apertura de nuevas verticales de negocio.",
          "Estructuración de soluciones técnicas vendibles alineadas a necesidades de mercado."
        ]
      },
      {
        company: "Minverso",
        role: "Jefe de Simulación & Colaborador Estratégico",
        period: "Marzo 2025 – Actualidad",
        points: [
          "Despliegue de simuladores modulares en minería (Expomin 2025).",
          "Asesoría en infraestructura tecnológica y requerimientos técnicos complejos.",
          "Articulación de equipos multidisciplinarios para ejecución en terreno."
        ]
      },
      {
        company: "Brightti",
        role: "Socio Fundador",
        period: "Enero 2019 – Septiembre 2025",
        points: [
          "Lideré estrategia y operación regional, coordinando equipos de hasta 55 personas.",
          "Generé $500M CLP en 4 años con soluciones visuales para el sector automotriz.",
          "Desarrollé Autoverso: ecosistema con 3D real-time, IA y Digital Twins.",
          "Gestión de ciclo B2B completo con stakeholders C-level y análisis de rentabilidad."
        ]
      },
      {
        company: "Level Bin",
        role: "Jefe de Proyecto Digitalización & Coord. BIM",
        period: "1.5 años aprox.",
        points: [
          "Coordinación técnica y digitalización en la ampliación del Aeropuerto de Santiago.",
          "Liderazgo de equipo BIM y supervisión de modelos de alta complejidad."
        ]
      }
    ],
    expertise: [
      "Estrategia Tech & Digitalización",
      "Go-To-Market & Desarrollo B2B",
      "Gestión Operacional (Equipos 50+)",
      "Unreal Engine / 3D Experiences",
      "Digital Twins & Simulación GPU",
      "Realidad Aumentada (AR)",
      "Coordinación BIM",
      "Visualización CGI Fotorrealista"
    ]
  };

  const corporateData = {
    name: "Brightti Group SpA",
    legalName: "Brightti Group SpA",
    rut: "77.561.461-7",
    foundationDate: "22 de Abril, 2022",
    giro: "Digitalización y desarrollo de experiencias 3D",
    tagline: "Transformación digital y creación de experiencias inmersivas diseñadas para maximizar el rendimiento comercial y la permanencia digital.",
    metrics: [
      { value: "+$500M", label: "CLP Generados en Proyectos", icon: <TrendingUp size={16} /> },
      { value: "+240%", label: "Permanencia Digital", sub: "Promedio: 1.4 a ~5 min" },
      { value: "55+", label: "Coordinación de Equipos" }
    ],
    services: [
      { title: "Producción Audiovisual", icon: <Layers size={18} />, desc: "Videos comerciales y contenido digital de alto impacto." },
      { title: "Showrooms Digitales", icon: <Building2 size={18} />, desc: "Experiencias interactivas 3D que transforman la compra." },
      { title: "Visualización CGI", icon: <Cpu size={18} />, desc: "Modelado fotorrealista y renderizado de alta fidelidad." },
      { title: "Marketing & Ventas", icon: <TrendingUp size={18} />, desc: "Contenido estratégico para acelerar el embudo comercial." }
    ],
    summary: "Brightti Group SpA es una empresa de digitalización y desarrollo de experiencias digitales con enfoque estratégico. Combinamos diseño, tecnología e infraestructura propia para crear soluciones que mejoran significativamente el engagement del usuario y optimizan el rendimiento comercial."
  };


  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 selection:bg-neutral-900 selection:text-white">
      {/* Navigation Switcher */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200 no-print">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-neutral-900 rounded-sm flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">B</span>
            </div>
            <span className="font-display font-bold tracking-tight text-neutral-500 uppercase text-[10px]">Dossier Hub v2.0</span>
          </div>

          <div className="flex bg-neutral-100 p-1 rounded-full border border-neutral-200">
            <button 
              onClick={() => setActiveView("personal")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeView === "personal" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700"}`}
            >
              CV Personal
            </button>
            <button 
              onClick={() => setActiveView("corporate")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeView === "corporate" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-700"}`}
            >
              Perfil Empresa
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-20 pb-12">
        {activeView === "personal" ? (
          <PersonalCV profile={personalProfile} />
        ) : (
          <CorporateProfile data={corporateData} />
        )}
      </div>
    </div>
  );
}

function PersonalCV({ profile }: { profile: any }) {
  return (
    <motion.div 
      key="personal"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      id="profile-dossier" 
      className="max-w-5xl mx-auto bg-white shadow-2xl cv-container overflow-hidden min-h-[297mm]"
    >
      <header className="bg-neutral-900 text-white p-12 lg:p-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-block bg-neutral-800 text-neutral-400 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase">
              Curriculum Vitae 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-medium tracking-tighter leading-[0.9]">
              Javier Ignacio <br />
              <span className="text-neutral-400">Nef Ducci</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-xl leading-snug">
              {profile.tagline}
            </p>
          </div>
          <div className="space-y-3 pt-4 border-l border-neutral-800 pl-8">
            {profile.contacts.map((contact: any, idx: number) => (
              <div key={idx} className="flex items-center gap-3 text-neutral-400 text-sm hover:text-white transition-colors cursor-default">
                {contact.icon}
                <span>{contact.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 h-px bg-neutral-800 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
          <div>
            <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 italic">Formación</p>
            <p className="text-xs text-neutral-300">U. Gabriela Mistral<br />Animación Digital 3D</p>
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 italic">Idiomas</p>
            <p className="text-xs text-neutral-400">Español <span className="text-white">(Nativo)</span><br />Inglés <span className="text-white">(Intermedio)</span></p>
          </div>
          <div>
            <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 italic">Industrias</p>
            <p className="text-xs text-neutral-300">Automotriz · Minería<br />Tech · Inmersive</p>
          </div>
          <div className="flex justify-end items-end">
            <Linkedin size={20} className="text-neutral-600 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </header>
      
      <div className="p-12 lg:p-16 grid grid-cols-12 gap-16">
        <div className="col-span-12 lg:col-span-8 space-y-16">
          <section className="space-y-10">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-display font-medium tracking-tight">Experiencia Profesional</h2>
              <div className="h-px bg-neutral-200 flex-grow" />
            </div>
            <div className="space-y-12">
              {profile.experience.map((exp: any, idx: number) => (
                <div key={idx} className="group">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-2">
                    <div>
                      <h3 className="font-bold text-lg text-neutral-900">{exp.company}</h3>
                      <p className="text-sm text-neutral-500 font-medium">{exp.role}</p>
                    </div>
                    <span className="text-[10px] font-bold bg-neutral-100 px-3 py-1 rounded-full text-neutral-500 whitespace-nowrap">{exp.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {exp.points.map((p: string, pIdx: number) => (
                      <li key={pIdx} className="flex gap-3 text-neutral-600 text-sm leading-relaxed">
                        <span className="text-neutral-300 mt-1.5 shrink-0">•</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="col-span-12 lg:col-span-4 space-y-16">
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-100 pb-2">Trayectoria</h3>
            <p className="text-sm text-neutral-600 leading-relaxed font-light">
              {profile.summary}
            </p>
          </section>
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-100 pb-2">Expertise Técnica</h3>
            <div className="flex flex-wrap gap-2">
              {profile.expertise.map((skill: string, idx: number) => (
                <span key={idx} className="bg-neutral-900 text-white px-3 py-1.5 rounded-lg text-xs font-medium">{skill}</span>
              ))}
            </div>
          </section>
          
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest border-b border-neutral-100 pb-2">Referencia Profesional</h3>
            <div className="space-y-4">
              <p className="text-sm text-neutral-600 leading-relaxed italic relative">
                <span className="text-2xl text-neutral-200 absolute -top-4 -left-2">“</span>
                Su habilidad para proponer soluciones innovadoras y ejecutarlas con rigurosidad lo convierten en un colaborador de enorme valor.
              </p>
              <div>
                <p className="text-sm font-bold text-neutral-900">Mario Pizarro Oggero</p>
                <p className="text-xs text-neutral-500">Ex Product Manager, Nissan Chile</p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <footer className="p-12 bg-neutral-900 text-white text-center">
        <p className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest">
          Javier Nef Ducci · Curriculum Vitae 2026
        </p>
      </footer>
    </motion.div>
  );
}

function CorporateProfile({ data }: { data: any }) {
  return (
    <motion.div 
      key="corporate"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      id="profile-dossier" 
      className="max-w-5xl mx-auto bg-white shadow-2xl cv-container overflow-hidden min-h-[297mm]"
    >
      <header className="bg-neutral-900 text-white p-16 md:p-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none bg-gradient-to-l from-neutral-500 to-transparent" />
        <div className="relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 py-1.5 px-3 bg-neutral-800 border border-neutral-700 rounded-full">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Perfil Corporativo 2026</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-medium tracking-tighter leading-[0.9]">
            BRIGHTTI <br /> <span className="text-neutral-500">GROUP SpA</span>
          </h1>
          <p className="max-w-xl text-xl text-neutral-400 font-light leading-relaxed">
            {data.tagline}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-12">
        <aside className="col-span-12 lg:col-span-4 bg-neutral-50 p-12 border-r border-neutral-100 space-y-12">
          <section className="space-y-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 border-b border-neutral-200 pb-2 italic">Información General</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Razón Social</p>
                <p className="text-xs font-medium text-neutral-900">{data.legalName}</p>
              </div>
              <div>
                <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Giro</p>
                <p className="text-xs font-medium text-neutral-900">{data.giro}</p>
              </div>
              <div className="flex gap-8">
                <div>
                  <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider mb-1">RUT</p>
                  <p className="text-xs font-medium text-neutral-900">{data.rut}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Fundación</p>
                  <p className="text-xs font-medium text-neutral-900">{data.foundationDate}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 border-b border-neutral-200 pb-2 italic">Indicadores Clave</h3>
            <div className="space-y-10">
              {data.metrics.map((m: any, idx: number) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-4xl font-display font-bold tracking-tight text-neutral-900">{m.value}</span>
                    {m.icon && <div className="text-neutral-300">{m.icon}</div>}
                  </div>
                  <p className="text-[10px] font-bold uppercase text-neutral-500 tracking-wider">{m.label}</p>
                  {m.sub && <p className="text-[10px] text-neutral-400 italic">{m.sub}</p>}
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="p-6 bg-neutral-900 text-white rounded-xl space-y-3">
              <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-400">Propuesta de Valor</p>
              <p className="text-xs font-light leading-relaxed">
                "Integración de diseño, tecnología y visión comercial para soluciones que no solo se ven bien, sino que venden mejor."
              </p>
            </div>
          </section>
        </aside>

        <main className="col-span-12 lg:col-span-8 p-12 space-y-16">
          <section className="space-y-6">
            <div className="flex items-center gap-3">
               <span className="text-neutral-200 font-display font-bold text-5xl leading-none">01</span>
               <h2 className="text-xl font-display font-bold uppercase tracking-[0.2em] text-neutral-800">Resumen Ejecutivo</h2>
            </div>
            <p className="text-neutral-600 leading-relaxed text-lg font-light italic">
              {data.summary}
            </p>
          </section>

          <section className="space-y-10">
            <div className="flex items-center gap-3">
               <span className="text-neutral-200 font-display font-bold text-5xl leading-none">02</span>
               <h2 className="text-xl font-display font-bold uppercase tracking-[0.2em] text-neutral-800">Líneas de Servicio</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {data.services.map((s: any, idx: number) => (
                <div key={idx} className="space-y-3 group">
                  <div className="p-3 bg-neutral-50 rounded-xl w-fit text-neutral-400 group-hover:bg-neutral-900 group-hover:text-white transition-all duration-300">
                    {s.icon}
                  </div>
                  <h4 className="font-bold text-neutral-900 uppercase tracking-wide text-sm">{s.title}</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed font-light">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 flex flex-col md:flex-row gap-8 items-center">
            <div className="space-y-2 flex-1">
              <h4 className="font-bold text-neutral-900 uppercase text-xs tracking-widest">Capacidad Técnica</h4>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Infraestructura propia con servidores GPU NVIDIA A40 para renderizado Unreal Engine en tiempo real.
              </p>
            </div>
            <div className="flex gap-2">
               <span className="px-3 py-1.5 bg-neutral-900 text-white text-[9px] font-bold uppercase tracking-widest rounded">Unreal Engine</span>
               <span className="px-3 py-1.5 bg-neutral-200 text-neutral-700 text-[9px] font-bold uppercase tracking-widest rounded">GPU A40</span>
            </div>
          </section>
        </main>
      </div>

      <footer className="p-12 border-t border-neutral-100 text-center">
         <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
           Brightti Group SpA · Perfil Corporativo 2026
         </p>
      </footer>
    </motion.div>
  );
}


