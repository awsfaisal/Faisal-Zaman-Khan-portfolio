
import { motion } from 'framer-motion'
import {
  GitBranch,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
  Cloud,
  Code2,
  Server,
  Database,
  Terminal,
  GraduationCap,
  ExternalLink,
} from 'lucide-react'
import './App.css'

const skills = {
  "Cloud - AWS": [
    'EC2', 'S3', 'VPC', 'IAM', 'RDS', 'Route 53',
    'CloudWatch', 'CloudTrail', 'Lambda', 'ALB',
    'Auto Scaling', 'CloudFront', 'EBS', 'EFS',
  ],
  "DevOps & CI/CD": [
    'Jenkins', 'GitHub Actions', 'AWS CodePipeline',
    'CodeBuild', 'CodeDeploy', 'ArgoCD',
  ],
  "Infrastructure & Containers": [
    'Terraform', 'CloudFormation', 'Ansible',
    'Docker', 'Kubernetes', 'Amazon EKS',
  ],
  "Tools & Other Technologies": [
    'Linux', 'Git', 'GitHub', 'Nginx', 'MySQL',
    'Networking', 'Bash',
  ],
}

const projects = [
  {
    title: 'Production-Grade Three-Tier Web Application on AWS',
    description:
      'Designed a three-tier AWS architecture using public and private subnets, EC2, Application Load Balancer, Auto Scaling, RDS MySQL, and Nginx.',
    technologies: ['AWS', 'EC2', 'VPC', 'RDS', 'ALB', 'Auto Scaling'],
    link: 'https://github.com/awsfaisal/production-grade-3tier-aws-app',
  },
  {
    title: 'End-to-End CI/CD Pipeline for Full-Stack Application',
    description:
      'Built an automated CI/CD workflow to build, test, and deploy a full-stack application using AWS developer tools and GitHub.',
    technologies: ['AWS CodePipeline', 'CodeBuild', 'CodeDeploy', 'GitHub'],
    link: 'https://github.com/awsfaisal',
  },
]

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-xl font-bold text-slate-900">
            FZK<span className="text-blue-600">.</span>
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#experience" className="hover:text-blue-600">Experience</a>
            <a href="#skills" className="hover:text-blue-600">Skills</a>
            <a href="#projects" className="hover:text-blue-600">Projects</a>
            <a href="#education" className="hover:text-blue-600">Education</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>

          <a
            href="https://github.com/awsfaisal"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            GitHub <ArrowUpRight className="ml-1 inline" size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section
          id="home"
          className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32"
        >
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 font-semibold text-blue-600">
              AWS CLOUD & DEVOPS ENGINEER
            </p>

            <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
              Faisal Zaman Khan
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-slate-600 md:text-2xl">
              Learning. Building. Growing.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-600">
              I'm an AWS Cloud Intern at SmartBridge, passionate about cloud
              technologies, DevOps practices, automation, and building
              reliable infrastructure.
              I enjoy turning what I learn into practical projects, exploring
              new technologies, and continuously improving my technical skills.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                View My Projects <ArrowUpRight className="ml-2 inline" size={17} />
              </a>

              <a
                href="#contact"
                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex gap-5 text-slate-500">
              <a href="https://github.com/awsfaisal" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-blue-600">
                <GitBranch size={23} />
              </a>
              <a href="https://www.linkedin.com/in/faisal-zaman-khan-3ab0a5223/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-blue-600">
                <BriefcaseBusiness size={23} />
              </a>
              <a href="mailto:faisal8409developer@gmail.com" aria-label="Email" className="hover:text-blue-600">
                <Mail size={23} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src="/profile.jpg.jpg"
              alt="Faisal Zaman Khan"
              className="h-72 w-72 rounded-full border-8 border-blue-50 object-cover shadow-xl md:h-96 md:w-96"
            />
          </motion.div>
        </section>

        <section id="about" className="bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="Get to know me"
              title="About Me"
              description="A cloud and DevOps enthusiast who enjoys learning, experimenting, and building practical technology solutions."
            />

            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <Cloud className="mb-5 text-blue-600" size={32} />
                <h3 className="mb-3 text-xl font-bold">Cloud Computing</h3>
                <p className="leading-7 text-slate-600">
                  Learning and working with AWS services, cloud infrastructure,
                  networking, and deployment.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <Code2 className="mb-5 text-blue-600" size={32} />
                <h3 className="mb-3 text-xl font-bold">DevOps Practices</h3>
                <p className="leading-7 text-slate-600">
                  Exploring CI/CD pipelines, automation, infrastructure as
                  code, and container technologies.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <Server className="mb-5 text-blue-600" size={32} />
                <h3 className="mb-3 text-xl font-bold">Problem Solving</h3>
                <p className="leading-7 text-slate-600">
                  Improving my troubleshooting skills through hands-on
                  projects and continuous learning.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
          <SectionTitle
            eyebrow="My journey"
            title="Experience"
            description="My internship experience and practical exposure to cloud and DevOps technologies."
          />

          <div className="space-y-7">
            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">AWS Cloud Intern</h3>
                  <p className="mt-1 font-medium text-blue-600">SmartBridge · Hyderabad · On-site</p>
                </div>
                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                  Dec 2026 – Present
                </span>
              </div>
              <ul className="mt-5 list-inside list-disc space-y-2 leading-7 text-slate-600">
                <li>Building practical knowledge of AWS cloud services and infrastructure.</li>
                <li>Working on technical knowledge-transfer sessions and hands-on learning.</li>
                <li>Developing skills in cloud technologies, deployment, and infrastructure management.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">DevOps Engineer Intern</h3>
                  <p className="mt-1 font-medium text-blue-600">SkyOps · Remote</p>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
                  Sep 2026 – Nov 2026
                </span>
              </div>
              <ul className="mt-5 list-inside list-disc space-y-2 leading-7 text-slate-600">
                <li>Worked on cloud infrastructure monitoring and AI-assisted incident analysis.</li>
                <li>Analyzed AWS, Azure, and GCP Kubernetes cost estimates for multiple clusters and nodes.</li>
                <li>Investigated connectivity and HTTP errors and documented technical findings.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="What I work with"
              title="Technical Skills"
              description="Technologies and tools I have learned and practiced."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="rounded-2xl bg-white p-7 shadow-sm">
                  <h3 className="mb-5 text-xl font-bold text-slate-900">{category}</h3>
                  <div className="flex flex-wrap gap-3">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
          <SectionTitle
            eyebrow="Things I've built"
            title="Featured Projects"
            description="Practical projects where I applied my cloud and DevOps knowledge."
          />

          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((project) => (
              <div key={project.title} className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Database size={25} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center font-semibold text-blue-600 hover:text-blue-800"
                >
                  View Project <ExternalLink className="ml-2" size={16} />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionTitle eyebrow="Academic background" title="Education" />

            <div className="flex flex-col gap-5 rounded-2xl bg-white p-7 shadow-sm sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <GraduationCap size={30} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Bachelor of Computer Applications (BCA)
                </h3>
                <p className="mt-1 text-slate-600">
                  Dnyanopasak Shikshan Mandal · SRTM University
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  2021 – 2025 · CGPA: 7.43
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-24 text-center">
  <div className="mb-12 flex flex-col items-center text-center">

    <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
      Let's Connect
    </span>

    <h2 className="mt-4 text-4xl font-bold text-slate-900">
      Get In Touch
    </h2>

    <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-slate-600">
      I'm open to connecting with people, learning from the community,
      and exploring opportunities in Cloud and DevOps.
    </p>

  </div>
          <a
            href="mailto:faisal8409developer@gmail.com"
            className="inline-flex items-center rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Mail className="mr-2" size={19} /> Send Me an Email
          </a>

          <div className="mt-8 flex justify-center gap-6 text-slate-500">
            <a href="https://github.com/awsfaisal" target="_blank" rel="noreferrer" className="hover:text-blue-600">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/faisal-zaman-khan-3ab0a5223/" target="_blank" rel="noreferrer" className="hover:text-blue-600">
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 px-6 py-7 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Faisal Zaman Khan. Built with React and Tailwind CSS.
      </footer>
    </div>
  )
}

export default App
