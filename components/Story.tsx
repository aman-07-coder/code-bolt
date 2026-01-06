'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

export default function Story() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="min-h-screen py-20 px-6 flex items-center justify-center bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8">KILL THEM WITH SWEETNESS</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed"
        >
          <p>
            In 678 AD, a Saracen Fleet comprised of over 100 warships set sail for the storied walls of Constantinople.
          </p>
          <p>
            Upon their arrival, they are greeted by a dozen or so pitiful looking watercrafts which make up the far inferior Byzantine Navy. Licking their chops, the Saracens move like an enormous octopus to encapsulate the Byzantines.
          </p>
          <p>
            By the time the Saracen fleet sees the sun catch the thin bronze tubes jutting out from the prows of the Byzantine vessels, it's too late. Thousands of gallons of molten fire spring atop the unsuspecting Saracen Fleet, engulfing their ships and the surrounding sea in a fiery hellscape.
          </p>
          <p>
            It's no ordinary fire but a wet fire that spreads along the surface of the ocean like the plague and adheres to flesh and wood like glue. As the entire Saracen Navy is leveled, history receives its very first glimpse of a Byzantine secret weapon that would become the bane of their enemies existence: Greek Fire.
          </p>
          <p>
            Throughout the Byzantine's long reign, they share the recipe for Greek Fire with no one. It's kept under such close lock and key that it's eventually lost to the jaws of history. Over the centuries there has been countless debate about the ingredients used to make Greek Fire.
          </p>
          <p className="text-center mt-12">
            Historians and anthropologists are in agreement of a few ingredients: sulfur, quicklime, petroleum and…
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-12"
        >
          <h3 className="text-6xl md:text-8xl font-bold">CODEBOLT</h3>
        </motion.div>
      </div>
    </section>
  )
}

