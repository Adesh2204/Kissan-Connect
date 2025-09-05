import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { Github, Linkedin, Mail, User } from "lucide-react";

interface TeamMemberCardProps {
  name: string;
  role: string;
  description: string;
  avatar?: string;
  github?: string;
  linkedin?: string;
  email?: string;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  name,
  role,
  description,
  avatar,
  github,
  linkedin,
  email,
}) => {
  const initials = name.split(' ').map(n => n[0]).join('');

  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-white relative group/card dark:hover:shadow-2xl dark:hover:shadow-primary/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[20rem] h-auto rounded-3xl p-6 border shadow-soft hover:shadow-elegant transition-all duration-300">
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white text-center"
        >
          {name}
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-primary text-sm font-medium text-center mt-2 dark:text-primary"
        >
          {role}
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary to-secondary mx-auto flex items-center justify-center text-white text-3xl font-bold shadow-elegant">
            {avatar ? (
              <img
                src={avatar}
                alt={name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
        </CardItem>
        <CardItem
          as="p"
          translateZ="80"
          className="text-neutral-500 text-sm text-center mt-4 dark:text-neutral-300"
        >
          {description}
        </CardItem>
        <div className="flex justify-center items-center mt-6 space-x-4">
          {github && (
            <CardItem
              translateZ={20}
              as="a"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </CardItem>
          )}
          {linkedin && (
            <CardItem
              translateZ={20}
              as="a"
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </CardItem>
          )}
          {email && (
            <CardItem
              translateZ={20}
              as="a"
              href={`mailto:${email}`}
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </CardItem>
          )}
        </div>
      </CardBody>
    </CardContainer>
  );
};
