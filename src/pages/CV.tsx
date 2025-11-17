import { 
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  GraduationCap, 
  Award, 
  Languages, 
  Monitor, 
  Heart,
  User,
  Target,
  Briefcase
} from 'lucide-react';

const CV = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-2">ALEXANDRE PINGUIN</h1>
              <p className="text-xl text-blue-100 mb-6">
                Étudiant en BUT RT – Projet professionnel en marketing digital & communication
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <div className="flex items-center">
                  <Phone size={16} className="mr-2" />
                  <span>06 92 63 92 03</span>
                </div>
                <div className="flex items-center">
                  <Mail size={16} className="mr-2" />
                  <span>alexpinguin450@gmail.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={16} className="mr-2" />
                  <span>Saint-Louis, La Réunion</span>
                </div>
                <div className="flex items-center">
                  <Linkedin size={16} className="mr-2" />
                  <span>alexandre-pinguin-071b4531a</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Colonne de gauche */}
              <div className="lg:col-span-1 space-y-6">
                {/* Profil */}
                <div className="bg-tech-blue-light p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <User className="text-primary mr-3" size={24} />
                    <h2 className="text-xl font-bold text-primary">PROFIL</h2>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Étudiant en deuxième année de BUT Réseaux & Télécommunications, je construis
                    progressivement un projet professionnel orienté vers le marketing digital
                    et la communication. Curieux, organisé et à l&apos;aise avec les outils numériques,
                    je souhaite mettre mon intérêt pour les réseaux sociaux, le contenu en ligne
                    et la stratégie digitale au service de projets concrets.
                  </p>
                </div>

                {/* Qualités */}
                <div className="bg-tech-green-light p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <Award className="text-secondary mr-3" size={24} />
                    <h2 className="text-xl font-bold text-secondary">QUALITÉS</h2>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Esprit d&apos;équipe & collaboration
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Organisé et méthodique
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Sens du détail
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Capacité d&apos;adaptation
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Curiosité pour le numérique
                    </li>
                  </ul>
                </div>

                {/* Langues */}
                <div className="bg-gray-100 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <Languages className="text-primary mr-3" size={24} />
                    <h2 className="text-xl font-bold text-primary">LANGUES</h2>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Français</span>
                        <span className="text-secondary font-semibold">Langue maternelle</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Anglais</span>
                        <span className="text-secondary font-semibold">Niveau A2 (en progression)</span>
                      </div>
                      <p className="text-gray-600 text-xs">
                        Essentiel pour suivre les ressources et outils du marketing digital.
                      </p>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Espagnol</span>
                        <span className="text-secondary font-semibold">Niveau A2</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Logiciels */}
                <div className="bg-tech-blue-light p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <Monitor className="text-primary mr-3" size={24} />
                    <h2 className="text-xl font-bold text-primary">OUTILS & LOGICIELS</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="bg-white px-2 py-1 rounded">Canva</span>
                    <span className="bg-white px-2 py-1 rounded">Suite Google / LibreOffice</span>
                    <span className="bg-white px-2 py-1 rounded">Bases HTML</span>
                    <span className="bg-white px-2 py-1 rounded">Réseaux sociaux</span>
                    <span className="bg-white px-2 py-1 rounded">WordPress (notions)</span>
                    <span className="bg-white px-2 py-1 rounded">Outils de veille</span>
                    <span className="bg-white px-2 py-1 rounded">Linux</span>
                    <span className="bg-white px-2 py-1 rounded">Python (bases)</span>
                    <span className="bg-white px-2 py-1 rounded">Outils de visio</span>
                    <span className="bg-white px-2 py-1 rounded">Raspberry Pi / projets tech</span>
                  </div>
                </div>

                {/* Passions */}
                <div className="bg-tech-green-light p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <Heart className="text-secondary mr-3" size={24} />
                    <h2 className="text-xl font-bold text-secondary">CENTRES D&apos;INTÉRÊT</h2>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Réseaux sociaux & création de contenu
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Culture digitale & tendances web
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Mode & univers visuel
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      Sport & bien-être
                    </li>
                  </ul>
                </div>
              </div>

              {/* Colonne de droite */}
              <div className="lg:col-span-2 space-y-6">
                {/* Diplômes */}
                <div>
                  <div className="flex items-center mb-6">
                    <GraduationCap className="text-primary mr-3" size={28} />
                    <h2 className="text-2xl font-bold text-primary">PARCOURS & DIPLÔMES</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="border-l-4 border-primary pl-6">
                      <h3 className="font-bold text-lg">BUT Réseaux & Télécommunications – Parcours Cybersécurité</h3>
                      <p className="text-secondary font-semibold">2024 - en cours</p>
                      <p className="text-gray-600">
                        IUT de la Réunion – Formation professionnalisante qui m&apos;a permis de développer
                        une solide culture numérique et des bases techniques utiles pour piloter des projets digitaux.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-secondary pl-6">
                      <h3 className="font-bold text-lg">Bac STL (Sciences Technologiques de Laboratoire)</h3>
                      <p className="text-secondary font-semibold">2023 - 2024</p>
                      <p className="text-gray-600">
                        Lycée Antoine Roussin, Saint-Louis – Bac obtenu avec mention bien, développement
                        de la rigueur scientifique et du travail en équipe.
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-primary pl-6">
                      <h3 className="font-bold text-lg">Certification Pix</h3>
                      <p className="text-secondary font-semibold">2023 - 2024</p>
                      <p className="text-gray-600">
                        Validation de compétences numériques transversales (bureautique, web, sécurité).
                      </p>
                    </div>
                    
                    <div className="border-l-4 border-secondary pl-6">
                      <h3 className="font-bold text-lg">Attestation de suivi ANSSI</h3>
                      <p className="text-secondary font-semibold">2024</p>
                      <p className="text-gray-600">
                        Sensibilisation aux enjeux de cybersécurité, un atout pour comprendre
                        les risques liés aux plateformes et données dans le marketing digital.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Qualités détaillées */}
                <div>
                  <div className="flex items-center mb-6">
                    <Target className="text-secondary mr-3" size={28} />
                    <h2 className="text-2xl font-bold text-secondary">QUALITÉS DÉVELOPPÉES</h2>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Les projets réalisés en BUT m&apos;ont appris à travailler en équipe, à
                      communiquer efficacement et à respecter des contraintes de temps
                      et de qualité. Ces expériences sont directement transférables à la
                      gestion de projets de communication ou de campagnes digitales.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Mon parcours m&apos;a également habitué à m&apos;adapter à des environnements
                      nouveaux : passer d&apos;un univers scientifique (STL) à un BUT technique
                      puis ouvrir vers le marketing digital montre ma capacité à apprendre
                      et à évoluer.
                    </p>
                  </div>
                </div>

                {/* Expérience */}
                <div>
                  <div className="flex items-center mb-6">
                    <Briefcase className="text-primary mr-3" size={28} />
                    <h2 className="text-2xl font-bold text-primary">EXPÉRIENCES & PROJETS</h2>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Projets académiques en BUT RT :</strong> travaux pratiques en réseau,
                      cybersécurité et systèmes, qui m&apos;ont familiarisé avec l&apos;infrastructure
                      technique derrière les services digitaux (sites, applications, plateformes).
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Création de contenu sur les réseaux sociaux :</strong> gestion personnelle
                      de comptes, tests de formats, compréhension des mécanismes d&apos;engagement
                      et des attentes d&apos;une communauté en ligne.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Projet Personnel Professionnel (PPP) :</strong> travail approfondi sur
                      le secteur du marketing digital, les formations possibles (CCI, OpenClassrooms,
                      Digital College…), les métiers visés et les compétences à acquérir.
                    </p>
                  </div>
                </div>

                {/* Projet futur */}
                <div>
                  <div className="flex items-center mb-6">
                    <Target className="text-secondary mr-3" size={28} />
                    <h2 className="text-2xl font-bold text-secondary">PROJET FUTUR</h2>
                  </div>
                  
                  <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-lg">
                    <p className="leading-relaxed">
                      À moyen terme, je souhaite me diriger vers des fonctions telles que
                      chargé de communication digitale, assistant marketing ou chef de
                      projet digital. Pour cela, je vise une poursuite d&apos;études (Bachelor /
                      Mastère marketing digital ou communication) et la réalisation de
                      stages ou d&apos;une alternance afin d&apos;acquérir une première expérience
                      significative dans ce domaine.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CV;
