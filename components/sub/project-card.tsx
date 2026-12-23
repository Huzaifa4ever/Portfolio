import Image from "next/image";
import Link from "next/link";
import type { PropsWithChildren } from "react";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  /** Omit for client work that has no public URL. */
  link?: string;
};

const CARD_CLASS =
  "relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] flex-1";

/**
 * Most of this work is deployed privately for clients, so a card usually has
 * nowhere to point. Wrapping it in an anchor anyway would give every project
 * the hover and the pointer of something clickable and then do nothing, which
 * is worse than a panel that never claimed to be a link.
 */
const CardShell = ({ link, children }: PropsWithChildren<{ link?: string }>) =>
  link ? (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className={`${CARD_CLASS} transition hover:border-[#7042f8]`}
    >
      {children}
    </Link>
  ) : (
    <div className={CARD_CLASS}>{children}</div>
  );

export const ProjectCard = ({
  src,
  title,
  description,
  link,
}: ProjectCardProps) => {
  return (
    <CardShell link={link}>
      <Image
        src={src}
        alt={title}
        width={1000}
        height={1000}
        className="w-full object-contain"
      />

      <div className="relative p-4">
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-gray-300">{description}</p>
      </div>
    </CardShell>
  );
};
