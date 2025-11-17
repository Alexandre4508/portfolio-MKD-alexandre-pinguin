import { Shield, Thermometer, Lock, Network, Phone, MonitorSpeaker } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Audit de présence digitale d'une petite entreprise locale",
      description: "Analyse de la communication en ligne d'une structure réunionnaise et recommandations d'amélioration.",
      icon: Shield,
      color: "bg-red-500",
      details: "Étude des réseaux sociaux, du site web et des avis en ligne afin d'identifier les forces, faiblesses et opportunités. Propositions d'axes de contenu, de ton de communication et de calendrier éditorial adapté."
    },
    {
      title: "Campagne de communication pour un événement étudiant",
      description: "Création d'une mini-campagne social media autour d'un projet ou d'un événement universitaire.",
      icon: Thermometer,
      color: "bg-orange-500",
      details: "Réalisation de visuels sur Canva, rédaction de posts, choix des hashtags, planification des publications et suivi des retombées (engagement, portée, interactions)."
    },
    {
      title: "Conception d'un mini site vitrine",
      description: "Mise en place d'une structure de site pour présenter une activité ou un profil professionnel.",
      icon: Lock,
      color: "bg-purple-500",
      details: "Réflexion sur l'arborescence, les messages clés, la mise en avant des services et la cohérence graphique. Utilisation d'outils web et de bases techniques acquises en BUT RT."
    },
    {
      title: "Veille sur le marketing digital et les métiers du numérique",
      description: "Travail de recherche autour des métiers du marketing digital, des formations et des tendances du secteur.",
      icon: Network,
      color: "bg-blue-500",
      details: "Analyse de différentes sources (organismes de formation, articles spécialisés, chiffres clés) pour mieux comprendre les débouchés, les compétences attendues et les réalités du marché."
    },
    {
      title: "Gestion et animation de comptes sur les réseaux sociaux",
      description: "Création et publication régulière de contenus sur plusieurs plateformes.",
      icon: Phone,
      color: "bg-green-500",
      details: "Mise en place d'une identité de ton, tests de formats variés (stories, posts, visuels), observation des performances et adaptation du contenu en fonction des retours."
    },
    {
      title: "Projet professionnel personnalisé : transition vers le marketing digital",
      description: "Construction d'un projet de réorientation depuis la cybersécurité vers la communication digitale.",
      icon: MonitorSpeaker,
      color: "bg-indigo-500",
      details: "Rédaction d'un projet personnel professionnel, identification des compétences transférables, repérage des formations (CCI, OpenClassrooms, Digital College…) et définition d'un plan d'action concret."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Mes Projets
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Une sélection de projets et démarches qui illustrent ma transition vers le
            marketing digital, la communication et la gestion de projets numériques.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-slide-in group"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="p-6">
                  <div className={`${project.color} text-white p-4 rounded-lg w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent size={32} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  <div className="border-t pt-4">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {project.details}
                    </p>
                  </div>
                </div>
                
                <div className="bg-gray-50 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 font-medium">Projet orienté marketing digital</span>
                    <div className="flex space-x-1">
                      {[1, 2, 3].map((star) => (
                        <div key={star} className="w-2 h-2 bg-primary rounded-full"></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-xl shadow-lg text-center animate-fade-in">
          <h2 className="text-2xl font-bold mb-4">
            Compétences développées
          </h2>
          <p className="text-blue-100 mb-6 max-w-3xl mx-auto">
            Ces projets m&apos;ont permis de renforcer mon profil dans le numérique en
            développant des compétences en stratégie digitale, création de contenu,
            gestion de projet et compréhension des enjeux du marché.
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Stratégie digitale</h3>
              <p className="text-sm text-blue-100">Réflexion sur les objectifs et les cibles</p>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Social media</h3>
              <p className="text-sm text-blue-100">Animation de communautés en ligne</p>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Gestion de projet</h3>
              <p className="text-sm text-blue-100">Organisation, planification et suivi</p>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Veille & analyse</h3>
              <p className="text-sm text-blue-100">Compréhension des tendances du marché</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
