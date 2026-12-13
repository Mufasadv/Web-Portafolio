import Image from 'next/image';

export const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 py-24">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(133,206,209,0.15)_0%,transparent_70%)]" />
      
      <div className="z-10 max-w-5xl w-full grid gap-12 md:grid-cols-2 items-center animate-hero-in">
        <div className="text-center md:text-left">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Ingeniero en Computación | <span className="text-accent">Especialista en Integraciones API-REST</span>
          </h1>
          
          <p className="mb-10 text-lg text-gray-400 md:text-xl">
            Conectando ecosistemas de e-commerce con infraestructura robusta y escalable. 
            Experto en Node.js, automatización de flujos de datos y gestión de bases de datos críticas.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row justify-center md:justify-start">
            <a
              href="#experiencia"
              className="inline-flex items-center justify-center rounded-md px-6 py-3 text-base font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] bg-accent text-black hover:bg-accent-hover"
            >
              Ver Experiencia
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-md px-6 py-3 text-base font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] border border-accent text-accent hover:bg-accent hover:text-black"
            >
              Contactar
            </a>
          </div>
        </div>

        <div className="relative w-full max-w-sm mx-auto md:ml-auto flex items-center justify-center">
          {/* Glow behind the person */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 bg-accent/25 blur-[100px] rounded-full" />
          
          {/* Image with soft fade mask */}
          <Image
            src="/profile.jpg"
            alt="Matias Castro"
            width={400}
            height={600}
            className="relative z-10 w-full h-auto object-contain [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_80%)]"
            priority
          />
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-10 w-64 h-64 bg-accent/10 blur-[120px] rounded-full animate-pulse" />
    </section>
  );
};
