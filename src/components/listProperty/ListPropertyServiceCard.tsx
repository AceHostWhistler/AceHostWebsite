import React from "react";

interface ListPropertyServiceCardProps {
  title: string;
  description: string;
}

export default function ListPropertyServiceCard({
  title,
  description,
}: ListPropertyServiceCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-stone-200/80 transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(28,25,23,0.08)]">
      <h3 className="mb-3 text-xl font-semibold tracking-tight text-stone-950">
        {title}
      </h3>
      <p className="leading-relaxed text-stone-600">{description}</p>
    </div>
  );
}
