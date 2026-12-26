"use client";

import { useEffect, useState } from "react";
import CountUp from "react-countup";


export const Stats = () => {
  const [commitCount, setCommitCount] = useState(145);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/github-commits", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch GitHub commits");
        }
        return response.json();
      })
      .then((data) => {
        if (Number.isFinite(data.totalCommits)) {
          setCommitCount(data.totalCommits);
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, []);

  const stats = [
    {
      num: 7,
      text: "Years of programming experience",
    },
    {
      num: 12,
      text: "Project completed",
    },
    {
      num: 4,
      text: "Technologies mastered",
    },
    {
      num: commitCount,
      text: "Code commits",
    },
  ];

  return (
    <section className="pt-4 pb-12 xl:pt-0 xl:pb-0">
        <div className="container mx-auto">
            <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl:max-w-none">
            {stats.map((item,index) =>{
                return (
                <div 
                className="flex-1 flex gap-4 items-center justify-center xl:justify-start"
                key={index}
                >
                    <CountUp 
                        end={item.num} 
                        duration={5} 
                        delay={2}
                        className="text-4xl xl:text-6xl font-extrabold"
                    />
                    <p className={`${
                            item.text.length < 15 ? "max-w-[100px]":"max-w-[150px]"
                        } leading-sung text-white/80 `}
                    >
                        {item.text}
                    </p>
                </div>
                );
            })}
            </div>
        </div>
    </section>
  )
}
