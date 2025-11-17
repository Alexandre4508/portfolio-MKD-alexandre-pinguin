import { ArrowRight, Network, Shield, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
  <section
  className="relative text-white py-20 bg-cover bg-center"
  style={{ backgroundImage: "url('/hero-marketing.jpg')" }}
>
  {/* voile plus léger ET qui ne bloque pas les clics */}
  <div className="absolute inset-0 bg-black/20 pointer-events-none" />

  {/* contenu au-dessus du voile */}
  <div className="relative z-10 container mx-auto px-4 text-center">

          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Bienvenue sur mon portfolio
            </h1>
            <h2 className="text-2xl md:text-3xl mb-8 text-blue-100">
              Alexandre Pinguin
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-200 max-w-3xl mx-auto">
              Étudiant en BUT Réseaux & Télécommunications en projet de réorientation
              vers le marketing digital et la communication numérique.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link 
                to="/about" 
                className="bg-secondary hover:bg-secondary-dark px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
              >
                Découvrir mon profil
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link 
                to="/projects" 
                className="bg-transparent border-2 border-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center"
              >
                Voir mes projets
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Mes domaines d&apos;intérêt
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in">
              <div className="bg-primary text-white p-4 rounded-lg w-fit mb-6">
                <Network size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">Communication & marketing digital</h4>
              <p className="text-gray-600">
                Développer la visibilité des marques grâce aux réseaux sociaux,
                au storytelling et à des stratégies de communication adaptées aux
                nouveaux usages numériques.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in" style={{animationDelay: '0.2s'}}>
              <div className="bg-secondary text-white p-4 rounded-lg w-fit mb-6">
                <Shield size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">Stratégie de contenu & social media</h4>
              <p className="text-gray-600">
                Création de contenus visuels et rédactionnels, animation de communautés,
                veille des tendances et optimisation de la présence en ligne.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-in" style={{animationDelay: '0.4s'}}>
              <div className="bg-primary text-white p-4 rounded-lg w-fit mb-6">
                <Code size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">Gestion de projet & culture numérique</h4>
              <p className="text-gray-600">
                S&apos;appuyer sur mon parcours technique pour piloter des projets digitaux,
                comprendre les outils web et collaborer avec des équipes variées
                (marketing, tech, création…).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-secondary to-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">
            Prêt à booster votre communication ?
          </h3>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Je suis à la recherche d&apos;un stage, d&apos;une alternance ou de projets
            collaboratifs en marketing digital, communication ou gestion de projet
            numérique à La Réunion ou à distance.
          </p>
          <Link 
            to="/contact" 
            className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl"
          >
            Me contacter
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
