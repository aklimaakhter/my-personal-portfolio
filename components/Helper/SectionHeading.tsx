import React from "react";

type Props = {
  title_1: string;
  title_2: string;
  description: string;
};

const SectionHeading = ({ description, title_1, title_2 }: Props) => {
  return (
    <div className="mb-12 text-center md:mb-16">
      <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
        {title_1}{" "}
        <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
          {title_2}
        </span>
      </h2>
      <p className="mx-auto max-w-2xl text-gray-400">{description}</p>
    </div>
  );
};

export default SectionHeading;