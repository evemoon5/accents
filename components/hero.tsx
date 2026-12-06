"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDownRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      {/* Background with grain */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Главное фото справа */}
      <div className="absolute top-[76px] bottom-0 right-0 w-[55%] md:w-auto md:aspect-square pointer-events-none opacity-40 md:opacity-100">
        {/* Левый край фото «размазан» влево, как мазок кистью: крайняя полоска картинки растянута и плавно тает */}
        <svg
          aria-hidden="true"
          className="hidden md:block absolute right-[90%] top-0 h-full w-[calc(28vw+10%)]"
          viewBox="0 0 2 100"
          preserveAspectRatio="none"
          style={{
            filter: "blur(6px)",
            WebkitMaskImage:
              "linear-gradient(to left, black 0%, rgba(0,0,0,0.75) 12%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.07) 80%, transparent 100%)",
            maskImage:
              "linear-gradient(to left, black 0%, rgba(0,0,0,0.75) 12%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.07) 80%, transparent 100%)",
          }}
        >
          <image
            href="/main.jpeg"
            x="0"
            y="0"
            width="100"
            height="100"
            preserveAspectRatio="xMidYMid slice"
          />
        </svg>
        <Image
          src="/main.jpeg"
          alt="Украшения ручной работы Accents"
          fill
          priority
          className="object-cover"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 2.5%, rgba(0,0,0,0.6) 6%, black 10%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 2.5%, rgba(0,0,0,0.6) 6%, black 10%)",
          }}
        />
      </div>

      {/* Main content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-12 pt-32"
      >
        {/* Large headline */}
        <div className="max-w-[95vw]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary text-sm md:text-base tracking-[0.3em] uppercase mb-6"
          >
            Украшения ручной работы
          </motion.p>
          
          <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-bold leading-[0.85] tracking-tight uppercase">
            <motion.span
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
              className="block"
            >
              Носи
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
              className="block text-primary"
            >
              Смыслы
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 text-muted-foreground max-w-md text-lg"
          >
            У каждого смысла — своя форма, как и у наших украшений. 
            В основе каждого — крупные натуральные камни и сборка 
            в единственном экземпляре.
          </motion.p>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12"
        >
          <Link
            href="#catalog"
            className="group inline-flex items-center gap-4 text-primary hover:text-primary/80 transition-colors"
          >
            <span className="text-sm uppercase tracking-[0.2em]">Смотреть каталог</span>
            <span className="flex items-center justify-center w-12 h-12 border border-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <ArrowDownRight className="h-5 w-5" />
            </span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="relative z-20 bg-background border-t border-border py-4 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-sm uppercase tracking-[0.3em] text-muted-foreground mx-8">
              Натуральные камни — Единственный экземпляр — Проверенные материалы — Ручная работа — Качественная фурнитура — 
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
