import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function ProjectsSection({ projects }) {
  if (!projects || projects.length === 0) return null;

  return (
    <section id="projects" className="py-20 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-500/20 text-purple-400 border-purple-500/30">
            Projects
          </Badge>
          <h2 className="text-4xl font-bold text-white">
            Project yang Pernah Saya Buat
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="bg-slate-900 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 flex flex-col"
            >
              {/* Thumbnail placeholder */}
              <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-700 rounded-t-lg flex items-center justify-center">
                <span className="text-4xl">
                  {project.category === 'web' ? '🌐' :
                   project.category === 'mobile' ? '📱' : '💻'}
                </span>
              </div>

              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-white text-lg leading-tight">
                    {project.title}
                  </CardTitle>
                  {project.is_featured && (
                    <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 shrink-0 text-xs">
                      ⭐ Featured
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex flex-col flex-1 gap-4">
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech stack */}
                {project.tech_stack && project.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map((tech, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="border-slate-600 text-slate-300 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Links */}
                <div className="flex gap-2 mt-auto">
                  {project.live_url && (
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                      asChild
                    >
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                        Live Demo
                      </a>
                    </Button>
                  )}
                  {project.repo_url && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-slate-300 hover:bg-slate-800 flex-1"
                      asChild
                    >
                      <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}