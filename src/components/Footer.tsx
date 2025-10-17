import Link from "next/link";

const links = [
  { title: "Inicio", href: "#inicio" },
  { title: "Nosotros", href: "#historia" },
  { title: "Servicios", href: "#servicios" },
  { title: "Preguntas", href: "#preguntas" },
  { title: "Contacto", href: "#contacto" },
];

export default function FooterSection() {
  return (
    <footer className="py-16 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Link
          href="/"
          aria-label="ir al inicio"
          className="mx-auto block size-fit"
        >
          Global Serv VJ, S.C.
        </Link>

        <div className="my-8 flex flex-wrap justify-center gap-6 text-sm">
          {links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="text-muted-foreground hover:text-primary block duration-150"
            >
              <span>{link.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
