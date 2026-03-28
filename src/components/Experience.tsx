// import { motion } from 'framer-motion';
// import { Briefcase, MapPin, Calendar } from 'lucide-react';

// const experiences = [
//   {
//     title: 'Data Engineer',
//     company: 'CVS Healthcare',
//     location: 'Buffalo Grove, IL',
//     period: 'May 2022 - Present',
//     highlights: [
//       'Designed scalable ETL pipelines using <span class="tech-highlight">Python, Java, and Apache Spark</span>, processing multi-terabyte pharmacy datasets, reducing data ingestion latency by 35%',
//       'Built REST APIs and microservices with <span class="tech-highlight">Spring Boot and NodeJS</span> to unify pharmacy data, improving interoperability by 40%',
//       'Implemented streaming pipelines with <span class="tech-highlight">Kafka and RabbitMQ</span> to process real-time pharmacy transactions',
//       'Optimized database operations by tuning SQL queries, indexing, and partitioning, improving query performance by 50%',
//       'Orchestrated cloud-based workflows on <span class="tech-highlight">AWS S3, Lambda, and Glue</span>, reducing manual intervention by 30%'
//     ]
//   },
//   {
//     title: 'Data Engineer',
//     company: 'Subaru',
//     location: 'Camden, NJ',
//     period: 'Oct 2021 - May 2022',
//     highlights: [
//       'Designed batch ETL pipelines using <span class="tech-highlight">Python, SQL, and Airflow</span>, consolidating vehicle telemetry and service records',
//       'Exposed vehicle telemetry data through RESTful APIs and <span class="tech-highlight">Spring Boot</span> microservices',
//       'Developed real-time streaming pipelines with <span class="tech-highlight">Apache Kafka</span>, increasing alert delivery by 35%',
//       'Leveraged <span class="tech-highlight">AWS Redshift, S3, and Lambda</span> for large-scale telemetry data pipelines'
//     ]
//   },
//   {
//     title: 'SQL Developer',
//     company: 'Goldman Sachs',
//     location: 'Salt Lake City, UT',
//     period: 'May 2018 - Sep 2021',
//     highlights: [
//       'Engineered complex SQL queries in <span class="tech-highlight">Oracle and Snowflake</span>, improving portfolio report generation by 45%',
//       'Created relational and dimensional data models with star and snowflake schemas',
//       'Developed ETL pipelines using <span class="tech-highlight">SQL, Spark SQL, and Python</span> for investment data',
//       'Constructed interactive <span class="tech-highlight">Tableau and Power BI</span> dashboards for wealth advisors',
//       'Implemented database performance tuning, raising analytics throughput by 50%'
//     ]
//   },
//   {
//     title: 'ETL Developer',
//     company: 'Edutech Information',
//     location: 'Hyderabad, India',
//     period: 'Aug 2016 - Apr 2018',
//     highlights: [
//       'Designed end-to-end ETL workflows with <span class="tech-highlight">Java, Spring, and JDBC</span> to merge HR and project datasets',
//       'Built RESTful APIs to provide processed HR data, reducing retrieval latency by 25%',
//       'Automated ETL build and deployment using <span class="tech-highlight">Maven and Jenkins</span>',
//       'Created unit and integration tests achieving 95% pipeline reliability'
//     ]
//   },
//   {
//     title: 'Data Platform Engineer',
//     company: 'Codon Software Pvt Ltd',
//     location: 'Hyderabad, India',
//     period: 'Oct 2014 - Aug 2016',
//     highlights: [
//       'Engineered batch and real-time ETL pipelines with <span class="tech-highlight">Java and Shell scripting</span>',
//       'Streamlined relational schemas and optimized <span class="tech-highlight">Oracle 11g and MySQL</span> queries',
//       'Developed RESTful and SOAP APIs to deliver processed retail data',
//       'Deployed <span class="tech-highlight">Jenkins-based CI/CD pipelines</span>, accelerating release cycles by 30%'
//     ]
//   }
// ];

// const Experience = () => {
//   return (
//     <section id="experience" className="py-20 relative overflow-hidden bg-muted/20">
//       <div className="container mx-auto px-4 relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-6xl font-heading mb-4">
//             Professional <span className="text-gradient">Experience</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-champagne to-sandstone mx-auto" />
//         </motion.div>

//         <div className="relative max-w-6xl mx-auto">
//           {/* Timeline Line */}
//           <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-champagne via-sandstone to-champagne" />

//           {experiences.map((exp, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className={`relative mb-12 ${
//                 index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto md:text-left'
//               } md:w-1/2`}
//               data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
//             >
//               {/* Timeline Dot */}
//               <div className="hidden md:block absolute top-0 w-4 h-4 bg-gradient-to-br from-champagne to-sandstone rounded-full shadow-glow"
//                 style={{
//                   [index % 2 === 0 ? 'right' : 'left']: '-8px',
//                   boxShadow: '0 0 20px hsl(var(--sandstone))'
//                 }}
//               />

//               <motion.div
//                 whileHover={{ scale: 1.02, y: -5 }}
//                 className="glass-effect p-6 rounded-lg group cursor-pointer"
//               >
//                 <div className="flex items-center gap-2 mb-3 justify-start md:justify-end md:group-odd:justify-start">
//                   <Briefcase className="w-5 h-5 text-accent" />
//                   <h3 className="text-2xl font-heading text-gradient">{exp.title}</h3>
//                 </div>

//                 <div className="space-y-2 mb-4">
//                   <div className="flex items-center gap-2 text-sm text-muted-foreground justify-start md:justify-end md:group-odd:justify-start">
//                     <span className="font-semibold">{exp.company}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-sm text-muted-foreground justify-start md:justify-end md:group-odd:justify-start">
//                     <MapPin className="w-4 h-4" />
//                     <span>{exp.location}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-sm text-accent justify-start md:justify-end md:group-odd:justify-start">
//                     <Calendar className="w-4 h-4" />
//                     <span>{exp.period}</span>
//                   </div>
//                 </div>

//                 <ul className="space-y-3 text-left">
//                   {exp.highlights.map((highlight, i) => (
//                     <li 
//                       key={i} 
//                       className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
//                     >
//                       <span className="text-accent mt-1.5">▹</span>
//                       <span dangerouslySetInnerHTML={{ 
//                         __html: highlight.replace(
//                           /<span class="tech-highlight">(.*?)<\/span>/g, 
//                           '<span class="text-champagne font-medium">$1</span>'
//                         )
//                       }} />
//                     </li>
//                   ))}
//                 </ul>
//               </motion.div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;
























// import { motion } from 'framer-motion';
// import { Briefcase, MapPin, Calendar } from 'lucide-react';

// const experiences = [
//   {
//     title: 'Data Engineer',
//     company: 'CVS Healthcare',
//     location: 'Buffalo Grove, IL',
//     period: 'May 2022 - Present',
//     highlights: [
//       'Designed scalable ETL pipelines using <span class="tech-highlight">Python, Java, and Apache Spark</span>, processing multi-terabyte pharmacy datasets, reducing data ingestion latency by 35%',
//       'Built REST APIs and microservices with <span class="tech-highlight">Spring Boot and NodeJS</span> to unify pharmacy data, improving interoperability by 40%',
//       'Implemented streaming pipelines with <span class="tech-highlight">Kafka and RabbitMQ</span> to process real-time pharmacy transactions',
//       'Optimized database operations by tuning SQL queries, indexing, and partitioning, improving query performance by 50%',
//       'Orchestrated cloud-based workflows on <span class="tech-highlight">AWS S3, Lambda, and Glue</span>, reducing manual intervention by 30%'
//     ]
//   },
//   {
//     title: 'Data Engineer',
//     company: 'Subaru',
//     location: 'Camden, NJ',
//     period: 'Oct 2021 - May 2022',
//     highlights: [
//       'Designed batch ETL pipelines using <span class="tech-highlight">Python, SQL, and Airflow</span>, consolidating vehicle telemetry and service records',
//       'Exposed vehicle telemetry data through RESTful APIs and <span class="tech-highlight">Spring Boot</span> microservices',
//       'Developed real-time streaming pipelines with <span class="tech-highlight">Apache Kafka</span>, increasing alert delivery by 35%',
//       'Leveraged <span class="tech-highlight">AWS Redshift, S3, and Lambda</span> for large-scale telemetry data pipelines'
//     ]
//   },
//   {
//     title: 'SQL Developer',
//     company: 'Goldman Sachs',
//     location: 'Salt Lake City, UT',
//     period: 'May 2018 - Sep 2021',
//     highlights: [
//       'Engineered complex SQL queries in <span class="tech-highlight">Oracle and Snowflake</span>, improving portfolio report generation by 45%',
//       'Created relational and dimensional data models with star and snowflake schemas',
//       'Developed ETL pipelines using <span class="tech-highlight">SQL, Spark SQL, and Python</span> for investment data',
//       'Constructed interactive <span class="tech-highlight">Tableau and Power BI</span> dashboards for wealth advisors',
//       'Implemented database performance tuning, raising analytics throughput by 50%'
//     ]
//   },
//   {
//     title: 'ETL Developer',
//     company: 'Edutech Information',
//     location: 'Hyderabad, India',
//     period: 'Aug 2016 - Apr 2018',
//     highlights: [
//       'Designed end-to-end ETL workflows with <span class="tech-highlight">Java, Spring, and JDBC</span> to merge HR and project datasets',
//       'Built RESTful APIs to provide processed HR data, reducing retrieval latency by 25%',
//       'Automated ETL build and deployment using <span class="tech-highlight">Maven and Jenkins</span>',
//       'Created unit and integration tests achieving 95% pipeline reliability'
//     ]
//   },
//   {
//     title: 'Data Platform Engineer',
//     company: 'Codon Software Pvt Ltd',
//     location: 'Hyderabad, India',
//     period: 'Oct 2014 - Aug 2016',
//     highlights: [
//       'Engineered batch and real-time ETL pipelines with <span class="tech-highlight">Java and Shell scripting</span>',
//       'Streamlined relational schemas and optimized <span class="tech-highlight">Oracle 11g and MySQL</span> queries',
//       'Developed RESTful and SOAP APIs to deliver processed retail data',
//       'Deployed <span class="tech-highlight">Jenkins-based CI/CD pipelines</span>, accelerating release cycles by 30%'
//     ]
//   }
// ];

// const Experience = () => {
//   return (
//     <section id="experience" className="py-20 relative overflow-hidden bg-muted/20">
//       <div className="container mx-auto px-4 relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-6xl font-heading mb-4">
//             Professional <span className="text-gradient">Experience</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-champagne to-sandstone mx-auto" />
//         </motion.div>

//         <div className="relative max-w-6xl mx-auto">
//           {/* Timeline Line */}
//           <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-champagne via-sandstone to-champagne" />

//           {experiences.map((exp, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: index * 0.1 }}
//               className={`relative mb-12 ${
//                 index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'
//               } md:w-1/2`}
//               data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
//             >
//               {/* Timeline Dot */}
//               <div className="hidden md:block absolute top-0 w-4 h-4 bg-gradient-to-br from-champagne to-sandstone rounded-full shadow-glow"
//                 style={{
//                   [index % 2 === 0 ? 'right' : 'left']: '-8px',
//                   boxShadow: '0 0 20px hsl(var(--sandstone))'
//                 }}
//               />

//               <motion.div
//                 whileHover={{ scale: 1.02, y: -5 }}
//                 className="glass-effect p-6 rounded-lg group cursor-pointer"
//               >
//                 <div className="flex items-center gap-2 mb-3 justify-start">
//                   <Briefcase className="w-5 h-5 text-orange-500" />
//                   <h3 className="text-2xl font-heading text-gradient">{exp.title}</h3>
//                 </div>

//                 <div className="space-y-2 mb-4">
//                   <div className="flex items-center gap-2 text-sm text-muted-foreground justify-start">
//                     <span className="font-semibold">{exp.company}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-sm text-muted-foreground justify-start">
//                     <MapPin className="w-4 h-4" />
//                     <span>{exp.location}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-sm text-purple-500 justify-start">
//                     <Calendar className="w-4 h-4" />
//                     <span>{exp.period}</span>
//                   </div>
//                 </div>

//                 <ul className="space-y-3 text-left">
//                   {exp.highlights.map((highlight, i) => (
//                     <li 
//                       key={i} 
//                       className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
//                     >
//                       <span className="text-accent mt-1.5">▹</span>
//                       <span dangerouslySetInnerHTML={{ 
//                         __html: highlight.replace(
//                           /<span class="tech-highlight">(.*?)<\/span>/g, 
//                           '<span class="text-purple-700 font-medium">$1</span>'
//                         )
//                       }} />
//                     </li>
//                   ))}
//                 </ul>
//               </motion.div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;














































import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'Graduate Electrical Intern',
    company: 'Yadavian Engineering PLLC',
    location: 'Irving, TX',
    period: 'Jun 2024 - Dec 2024',
    highlights: [
      'Produced NEC-compliant one-line diagrams, grounding layouts, and MV/LV distribution designs in <span class="tech-highlight">AutoCAD and Revit</span> which ensured 100% QA approval on first submission.',
      'Applied load calculations and voltage drop analysis to validate conductor sizing and breaker selection which prevented redesign requests from the construction team and kept installations accurate the first time.',
      'Used coordinated <span class="tech-highlight">BIM modeling</span> to position lighting and life-safety devices correctly within architectural constraints which helped field teams avoid layout conflicts and improved installation speed by around 15%.',
      'Verified compatibility of switchgear, transformers, and UPS equipment by reviewing vendor technical data which shortened approval cycles by 18% and supported timely procurement.',
      'Addressed potential routing issues by participating in inter-discipline coordination reviews with mechanical and architectural teams which reduced anticipated rework and increased field productivity during rough-in phases.',
      'Conducted onsite validation of installed electrical systems and updated as-built documentation and BOMs which enabled smooth inspection closeouts and improved accuracy in final turnover packages.'
    ]
  },
  {
    title: 'Electrical Engineer',
    company: 'Summit Marine Exports Pvt Ltd',
    location: 'West Godavari, India',
    period: 'May 2020 - Jun 2022',
    highlights: [
      'Increased vessel power availability by using multimeters and insulation testers to maintain motors, switchgear, and LV distribution equipment which reduced unscheduled outages by 20% across routine operations.',
      'Restored propulsion and lighting systems by identifying faults through continuity checks and grounding assessments which accelerated repair completion times and improved recovery performance by 30%.',
      'Improved electrical reliability by redesigning small motor control circuits and upgrading worn components based on power quality and operational data which resulted in a 24% increase in system uptime.',
      'Elevated onboard safety through consistent enforcement of <span class="tech-highlight">LOTO procedures</span> and NFPA-compliant inspection checklists which prevented electrical incidents and ensured safe maintenance execution.',
      'Minimized navigation disruption by isolating emergency failures under time-sensitive conditions and using diagnostic tools to re-energize critical power loads within an average of 2 hours during offshore deployment.',
      'Reduced exposure to shock hazards by verifying grounding continuity and correcting improper bonding issues which ensured vessel compliance with marine electrical protection standards.',
      'Strengthened operational documentation by updating maintenance logs, creating clear as-built diagrams, and keeping BOMs current which shortened audit preparation efforts by roughly 25 hours monthly.',
      'Advanced troubleshooting capability by learning vessel monitoring systems and automation diagnostic practices which enabled faster decision-making and lowered the need for external support.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative overflow-hidden bg-muted/20">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-heading mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-champagne to-sandstone mx-auto" />
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-champagne via-sandstone to-champagne" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'
              } md:w-1/2`}
              data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
            >
              {/* Timeline Dot */}
              <div className="hidden md:block absolute top-0 w-4 h-4 bg-gradient-to-br from-champagne to-sandstone rounded-full shadow-glow"
                style={{
                  [index % 2 === 0 ? 'right' : 'left']: '-8px',
                  boxShadow: '0 0 20px hsl(var(--sandstone))'
                }}
              />

              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass-effect p-6 rounded-lg group cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3 justify-start">
                  <Briefcase className="w-5 h-5 text-orange-500" />
                  <h3 className="text-2xl font-heading text-gradient">{exp.title}</h3>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground justify-start">
                    <span className="font-semibold">{exp.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground justify-start">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-purple-500 justify-start">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 text-left">
                  {exp.highlights.map((highlight, i) => (
                    <li 
                      key={i} 
                      className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-accent mt-1.5">▹</span>
                      <span dangerouslySetInnerHTML={{ 
                        __html: highlight.replace(
                          /<span class="tech-highlight">(.*?)<\/span>/g, 
                          '<span class="text-purple-700 font-medium">$1</span>'
                        )
                      }} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
