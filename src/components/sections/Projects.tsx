import { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { theme } from '../../styles/theme';
import { /*FaGithub, FaExternalLinkAlt,*/ FaItchIo, FaYoutube  } from 'react-icons/fa';

type ProjectCategory =
  | "Personal Project"
  | "Uni Solo Project"
  | "Expanded Uni Solo Project"
  | "Uni Group Project"
  | "Expanded Uni Group Project"
  | "Game Jam"
;

interface ProjectData {
  id: number;
  title: string;
  description: string;
  image: string;
  gif?: string;
  category: ProjectCategory;
  techStack: string[];
  itchUrl?: string;
  youTubeUrl?: string;
}

const ProjectsSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  padding: ${theme.spacing.lg} 0;

  @media (min-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.xl} 0;
  }
`;

const SectionTitle = styled(motion.h2)`
  text-align: center;
  font-size: clamp(2rem, 4vw, 2.5rem);
  margin-bottom: calc(${theme.spacing.xl} * 1.5);
  color: ${theme.colors.textLight};
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -${theme.spacing.md};
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background-color: ${theme.colors.accent};
    border-radius: 2px;
  }

  @media (min-width: ${theme.breakpoints.md}) {
    margin-bottom: calc(${theme.spacing.xl} * 2);
  }
`;

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: ${theme.spacing.lg};
  width: 100%;
  margin-top: ${theme.spacing.lg};

  @media (min-width: ${theme.breakpoints.md}) {
    gap: ${theme.spacing.xl};
    margin-top: ${theme.spacing.xl};
  }
`;

const ProjectCard = styled(motion.div)`
  background: ${theme.colors.glass.background};
  backdrop-filter: blur(8px);
  border-radius: 12px;
  overflow: hidden;
  color: ${theme.colors.textLight};
  transition: all ${theme.transitions.default};
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(246, 177, 122, 0.15);
  }
`;

const ProjectImage = styled.div<{ imageUrl: string }>`
  width: 100%;
  height: 180px;
  background-image: url(${props => props.imageUrl});
  background-size: cover;
  background-position: center;
  position: relative;

  @media (min-width: ${theme.breakpoints.md}) {
    height: 220px;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 40%;
    background: linear-gradient(to top, ${theme.colors.glass.card}, transparent);
  }
`;

const ProjectContent = styled.div`
  padding: ${theme.spacing.md};
  flex: 1;
  display: flex;
  flex-direction: column;

  @media (min-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.lg};
  }
`;

const ProjectTitle = styled.h3`
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  margin-bottom: ${theme.spacing.sm};
  color: ${theme.colors.light};
  font-weight: 600;
`;

const ProjectDescription = styled.p`
  color: ${theme.colors.textLight};
  margin-bottom: ${theme.spacing.lg};
  font-size: clamp(0.9rem, 2vw, 1rem);
  line-height: 1.6;
  flex: 1;
  opacity: 0.9;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.xs};
  margin-bottom: ${theme.spacing.md};

  @media (min-width: ${theme.breakpoints.md}) {
    gap: ${theme.spacing.sm};
    margin-bottom: ${theme.spacing.lg};
  }
`;

const TechTag = styled.span`
  background: ${theme.colors.glass.card};
  color: ${theme.colors.accent};
  padding: 4px 10px;
  border-radius: 20px;
  font-size: clamp(0.75rem, 2vw, 0.85rem);
  font-weight: 500;
  transition: all ${theme.transitions.default};

  @media (min-width: ${theme.breakpoints.md}) {
    padding: 6px 12px;
  }

  &:hover {
    background: ${theme.colors.gradient.accent};
    color: ${theme.colors.textDark};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(246, 177, 122, 0.2);
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.md};
  margin-top: auto;
  padding-top: ${theme.spacing.md};
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  
  a {
    color: ${theme.colors.accent};
    font-size: clamp(1rem, 2vw, 1.2rem);
    transition: all ${theme.transitions.default};
    padding: ${theme.spacing.xs};
    border-radius: 4px;
    
    &:hover {
      color: ${theme.colors.light};
      background: ${theme.colors.glass.card};
      transform: translateY(-2px);
    }
  }
`;

const categoryColors: Record<ProjectCategory, string> = {
  "Personal Project": "#B4D88B",             // fresh sage-lime
  "Uni Solo Project": "#E9B44C",             // saffron (theme accent)
  "Expanded Uni Solo Project": "#F4D58D",    // pale saffron
  "Uni Group Project": "#6C9FD8",            // dusty blue
  "Expanded Uni Group Project": "#8FD6D0",   // aqua
  "Game Jam": "#E4572E",                     // coral (theme highlight)
};
const ImageWrapper = styled.div`
  position: relative;
`;

const CategoryBadge = styled.span<{ color: string }>`
  position: absolute;
  top: ${theme.spacing.sm};
  left: ${theme.spacing.sm};
  z-index: 1;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #1a1a1a;
  background: ${props => props.color};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
`;

const ProjectCardItem = ({
  project,
  itemVariants,
}: {
  project: ProjectData;
  itemVariants: any;
}) => {
  const [hovered, setHovered] = useState(false);

  // Preload the gif so the first hover doesn't flicker
  useEffect(() => {
    if (project.gif) {
      const img = new Image();
      img.src = project.gif;
    }
  }, [project.gif]);

  const imageUrl = hovered && project.gif ? project.gif : project.image;

  return (
    <ProjectCard
      variants={itemVariants}
      role="listitem"
      aria-labelledby={`project-title-${project.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered(h => !h)} // tap to toggle on touch devices
    >
      <ImageWrapper>
        <ProjectImage
          imageUrl={imageUrl}
          role="img"
          aria-label={`Screenshot of ${project.title}`}
        />
  <CategoryBadge color={categoryColors[project.category]}>
    {project.category}
  </CategoryBadge>
</ImageWrapper>
<ProjectContent>
  <ProjectTitle id={`project-title-${project.id}`}>{project.title}</ProjectTitle>
  <ProjectDescription>{project.description}</ProjectDescription>
        <TechStack role="list" aria-label={`Technologies used in ${project.title}`}>
          {project.techStack.map((tech) => (
            <TechTag key={tech} role="listitem">{tech}</TechTag>
          ))}
        </TechStack>
        {(project.youTubeUrl || project.itchUrl) && (
          <ProjectLinks>
            <span style={{ width: '100%' }}>Project Links:</span>
            {project.itchUrl && (
              <a
                href={project.itchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} Itch.io webpage`}
              >
                <FaItchIo aria-hidden="true" />
                <span className="sr-only">Itch Page</span>
              </a>
            )}
            {project.youTubeUrl && (
              <a
                href={project.youTubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} Youtube video Link`}
              >
                <FaYoutube aria-hidden="true" />
                <span className="sr-only">Youtube Link</span>
              </a>
            )}
          </ProjectLinks>
        )}
      </ProjectContent>
    </ProjectCard>
  );
};

const projects: ProjectData[] = [
  {
    id: 1,
    title: "Pulbere",
    category: "Uni Group Project",
    description: "Cross Discipline group project that developed fast paced Telekinesis FPS with Vampiric theming. Personally developed the Main telekinesis mechanic and Highlight selection logic alongside the enemy Artificial intelligence using Unreal's State Trees.",
    image: "/Images/Projects/Pulbere.png",
    gif: "/Gifs/Pulbere.gif",   // optional
    techStack: ["Unreal Engine 5", "C++"],
    itchUrl: "https://barely-stable-games.itch.io/pulbere",
  },
   {
    id: 2,
    title: "Space Ship Controller",
    category: "Uni Solo Project",
    description: "Custom Space ship controller built in Unreal Engine, Full degrees of movement by storing orientation through Quaternions.",
    image: "/Images/Projects/SpaceShip.png",
    gif: "/Gifs/SpaceShip.gif",   // optional
    techStack: ["Unreal Engine 5", "C++"],
    youTubeUrl: "https://youtu.be/DbZRahriYhQ",
  },
  {
    id: 3,
    title: "FPS Level Editor",
    category: "Uni Group Project",
    description: "Collaborative FPS game built for Playstation Hardware using university engine, Personally built the IMGui Level editor alongside swet up the animation and AI logic for the Dalek and Weepinfg angel enemies within game, hard coding animation of characters. ",
    image: "/Images/Projects/Editor.png",
    gif: "/Gifs/EditorDalek.gif",   // optional
    techStack: ["ENTT" , "Nlohmann JSON", "Jolt", "Dear ImGui", "PS5", "C++"],
    youTubeUrl: "https://youtube.com/watch?v=MeHMMtI4-Rg&feature=youtu.be",
  },
  {
    id: 4,
    title: "Modular Shaders",
    category: "Uni Solo Project",
    description: "Updated an existing render to include shadowmapping for directional, point and spot lights including Percenge Close Filtering, bloom post-processing and a modular shader system that cleanly seperates the shaders and their data.",
    image: "/Images/Projects/ShaderProject.png",
    gif: "/Gifs/Shaders.gif",   // optional
    techStack: ["DirectX 11", "C++", "HLSL"],
    youTubeUrl: "https://youtu.be/mmCqVFfUS0U",
  },
  {
      id: 5,
      title: "Nimbus Nemesis",
      category: "Uni Group Project",
      description: "Turn Based Strategy game inspired by FTL and Into The Breach. Personally built the interior systems, AI and Pathfinding logic using A*.",
      image: "/Images/Projects/NimbusNemesis.png",
      gif: "/Gifs/NimbusNemesis.gif",   // optional
      techStack: ["SFML 2", "C++"],
      youTubeUrl: "https://youtu.be/ftzIIyMgfqk",
    },
  {
      id: 6,
      title: "Clowning Around",
      category: "Game Jam",
      description: "Sidescrolling obstacle avoidance game made collaboratively for Global Game Jam, Built the underlying logic for item collection and use.",
      image: "/Images/Projects/ClowningAround.png",
      gif: "/Gifs/ClowningAround.gif",   // optional
      techStack: ["Unity", "C#"],
      itchUrl: "https://apolllloo.itch.io/clowning-around",
    },
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <ProjectsSection id="projects" role="region" aria-label="Featured Projects">
      <div className="container">
        <SectionTitle
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          role="heading"
          aria-level={2}
        >
          Featured Projects
        </SectionTitle>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <ProjectGrid role="list">
            {projects.map((project) => (
              <ProjectCardItem key={project.id} project={project} itemVariants={itemVariants} />
            ))}
          </ProjectGrid>
        </motion.div>
      </div>
    </ProjectsSection>
  );
};

export default Projects;
