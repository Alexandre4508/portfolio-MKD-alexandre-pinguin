import { GraduationCap, Target, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            À propos de moi
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-xl shadow-lg animate-slide-in">
            <div className="flex items-center mb-6">
              <div className="bg-primary text-white p-3 rounded-lg mr-4">
                <GraduationCap size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Mon parcours</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Je suis actuellement étudiant en deuxième année de BUT Réseaux et Télécommunications,
              parcours cybersécurité, à l&apos;IUT de La Réunion. Après un Bac STL obtenu avec mention bien,
              j&apos;ai choisi une formation technique pour développer des compétences solides dans le
              numérique. Au fil de mon cursus, j&apos;ai découvert un intérêt grandissant pour le
              marketing digital et la communication, domaines dans lesquels je souhaite désormais
              orienter mon projet professionnel.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg animate-slide-in" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center mb-6">
              <div className="bg-secondary text-white p-3 rounded-lg mr-4">
                <Target size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Ma motivation</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Ce qui me motive aujourd&apos;hui, c&apos;est l&apos;envie de mettre mon intérêt pour le numérique,
              les réseaux sociaux et la création de contenu au service de projets concrets :
              développer une stratégie digitale, valoriser une marque, raconter une histoire.
              Mon objectif est de lier ma base technique acquise en réseaux / cybersécurité
              avec des compétences en communication et marketing pour devenir, à terme,
              chef de projet digital ou responsable communication.
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg mb-12 animate-fade-in">
          <div className="flex items-center mb-6">
            <div className="bg-primary text-white p-3 rounded-lg mr-4">
              <Heart size={28} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Mes passions</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 text-primary">Marketing digital & communication</h3>
              <p className="text-gray-600 mb-4">
                Je m&apos;intéresse particulièrement aux stratégies de visibilité en ligne, à la façon
                dont une marque peut construire son image à travers le web, les réseaux sociaux,
                le contenu et la publicité digitale.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-secondary">Réseaux sociaux & création de contenu</h3>
              <p className="text-gray-600 mb-4">
                Je crée régulièrement du contenu sur différentes plateformes, ce qui m&apos;a permis
                d&apos;explorer les formats (vidéo, visuels, texte), de comprendre ce qui engage
                une communauté et de développer ma créativité.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-primary">Organisation & gestion de projet</h3>
              <p className="text-gray-600 mb-4">
                Les projets menés en BUT m&apos;ont appris à structurer mon travail, respecter des
                délais et collaborer avec d&apos;autres étudiants. Des qualités indispensables pour
                mener des campagnes digitales ou coordonner différents acteurs.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3 text-secondary">Veille & culture numérique</h3>
              <p className="text-gray-600 mb-4">
                Je suis de près l&apos;évolution du marché de la publicité en ligne, les tendances
                des réseaux sociaux et les nouveaux outils (SEO, analytics, automation) afin de
                comprendre les enjeux actuels du marketing digital.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-xl shadow-lg animate-fade-in">
          <div className="flex items-center mb-6">
            <div className="bg-white text-primary p-3 rounded-lg mr-4">
              <Award size={28} />
            </div>
            <h2 className="text-2xl font-bold">Mes qualités</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white bg-opacity-20 p-4 rounded-lg text-center">
              <h3 className="font-semibold mb-2">Organisé</h3>
              <p className="text-sm text-blue-100">Gestion des priorités et des projets dans la durée</p>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg text-center">
              <h3 className="font-semibold mb-2">Rigoureux</h3>
              <p className="text-sm text-blue-100">Souci du détail dans les contenus et les analyses</p>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg text-center">
              <h3 className="font-semibold mb-2">À l&apos;écoute</h3>
              <p className="text-sm text-blue-100">Compréhension des besoins d&apos;une marque ou d&apos;un public</p>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-lg text-center">
              <h3 className="font-semibold mb-2">Adaptable</h3>
              <p className="text-sm text-blue-100">Capacité à évoluer d&apos;un univers technique vers le digital</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
