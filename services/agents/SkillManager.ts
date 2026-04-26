import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface SkillMetadata {
  id: string;
  name: string;
  description: string;
  content: string;
}

export class SkillManager {
  private skillsPath = path.join(process.cwd(), '.agents', 'skills');

  async getAvailableSkills(): Promise<SkillMetadata[]> {
    if (!fs.existsSync(this.skillsPath)) return [];

    const dirs = fs.readdirSync(this.skillsPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    const skills: SkillMetadata[] = [];

    for (const dir of dirs) {
      const skillFile = path.join(this.skillsPath, dir, 'SKILL.md');
      if (fs.existsSync(skillFile)) {
        const fileContent = fs.readFileSync(skillFile, 'utf8');
        const { data, content } = matter(fileContent);
        
        skills.push({
          id: dir,
          name: data.name || dir,
          description: data.description || '',
          content: content
        });
      }
    }

    return skills;
  }

  async getSkillContent(skillId: string): Promise<string> {
    const skillFile = path.join(this.skillsPath, skillId, 'SKILL.md');
    if (!fs.existsSync(skillFile)) return "";

    const fileContent = fs.readFileSync(skillFile, 'utf8');
    const { content } = matter(fileContent);
    
    // ในอนาคตสามารถขยายให้อ่านไฟล์ .md อื่นๆ ที่ linked อยู่ในไฟล์นี้ได้
    return content;
  }
}
