import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export type HomepageServiceCardProps = {
  title: string;
  description: string;
  image: string;
  href: string;
  linkText: string;
  index?: number;
  reduceMotion?: boolean | null;
};

export default function HomepageServiceCard({
  title,
  description,
  image,
  href,
  linkText,
  index = 0,
  reduceMotion = false,
}: HomepageServiceCardProps) {
  return (
    <motion.article
      className="group flex h-full flex-col"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="relative flex min-h-[20rem] flex-1 flex-col justify-end overflow-hidden rounded-2xl sm:min-h-[21rem]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 440px"
          className="object-cover image-zoom brightness-[0.78]"
          quality={80}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col p-5 sm:p-6">
          <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            <Link href={href} className="hover:text-white/90">
              {title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-[15px]">
            {description}
          </p>
          <Link
            href={href}
            className="mt-3 inline-flex items-center text-sm font-medium text-white"
          >
            {linkText}
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
