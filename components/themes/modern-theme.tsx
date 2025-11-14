'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Calendar, ExternalLink, Moon, Sun } from 'lucide-react';

interface ModernThemeProps {
  portfolio: any;
  preview?: boolean;
}

export default function ModernTheme({ portfolio, preview = false }: ModernThemeProps) {
  const [dark, setDark] = useState(false);

  return (
    <div className={`${dark ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
        {/* Fixed Navigation Bar */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                A
              </div>
              <span className="font-medium">Powered by Autofolio</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDark((s) => !s)}
                className="px-4 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition text-sm font-medium flex items-center gap-2"
              >
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                {dark ? 'Light' : 'Dark'}
              </button>
              {portfolio.contact_email && (
                <a 
                  href={`mailto:${portfolio.contact_email}`} 
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white border border-blue-700 transition text-sm font-medium"
                > 
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                </a>
              )}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="pt-20 max-w-6xl mx-auto space-y-16 py-12 px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <header className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 rounded-3xl blur-3xl -z-10" />
            <div className="space-y-6 p-8 md:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/50 backdrop-blur-sm shadow-xl">
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                  {portfolio.name}
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-medium">
                  {portfolio.title}
                </p>
              </div>
              {portfolio.contact_email && (
                <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                  <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <a
                    href={`mailto:${portfolio.contact_email}`}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-lg"
                  >
                    {portfolio.contact_email}
                  </a>
                </div>
              )}
            </div>
          </header>

          {/* About Section */}
          {portfolio.summary && (
            <section className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">About Me</h2>
              <Card className="border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                    {portfolio.summary}
                  </p>
                </CardContent>
              </Card>
            </section>
          )}

          {/* Skills Section */}
          {portfolio.skills && portfolio.skills.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Skills & Expertise</h2>
              <Card className="border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/50 backdrop-blur-sm shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-wrap gap-3">
                    {portfolio.skills.map((skill: string, index: number) => (
                      <Badge
                        key={index}
                        className="text-base px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-800 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition font-medium"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          )}

          {/* Experience Section */}
          {portfolio.experience && portfolio.experience.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Professional Experience</h2>
              <div className="space-y-4">
                {portfolio.experience.map((exp: any, index: number) => (
                  <Card 
                    key={index} 
                    className="group border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <CardContent className="pt-6 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                        <div className="space-y-1 flex-1">
                          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {exp.position}
                          </h3>
                          <p className="text-lg text-slate-600 dark:text-slate-400">{exp.company}</p>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg whitespace-nowrap">
                          <Calendar className="h-4 w-4" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {exp.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Education Section */}
          {portfolio.education && portfolio.education.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Education</h2>
              <div className="space-y-4">
                {portfolio.education.map((edu: any, index: number) => (
                  <Card 
                    key={index} 
                    className="border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <CardContent className="pt-6 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                        <div className="space-y-1 flex-1">
                          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-slate-600 dark:text-slate-400">{edu.institution}</p>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg whitespace-nowrap">
                          <Calendar className="h-4 w-4" />
                          <span>{edu.duration}</span>
                        </div>
                      </div>
                      {edu.description && (
                        <p className="text-slate-700 dark:text-slate-300">{edu.description}</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Projects Section */}
          {portfolio.projects && portfolio.projects.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Featured Projects</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {portfolio.projects.map((project: any, index: number) => (
                  <Card 
                    key={index} 
                    className="group border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <CardContent className="pt-6 space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {project.name}
                          </h3>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                            >
                              <ExternalLink className="h-5 w-5" />
                            </a>
                          )}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech: string, techIndex: number) => (
                            <Badge 
                              key={techIndex} 
                              className="text-xs px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg font-medium"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Footer */}
          <footer className="text-center pt-8 border-t border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              © {new Date().getFullYear()} {portfolio.name} — Built with ❤️ and Autofolio
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}