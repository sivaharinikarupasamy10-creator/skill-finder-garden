import { describe, it, expect } from 'vitest';
import { skills, recommendSkills, progressPercent } from '@/lib/skills';
describe('Personalized skill recommendations',()=>{
 it('recommends visual skills for drawing and art interests',()=>{expect(recommendSkills(['Art & design'],'drawing','Start freelancing').map(s=>s.id)).toContain('design');});
 it('recommends technology skills for coding interests',()=>{expect(recommendSkills(['Technology'],'coding websites','Get a job').map(s=>s.id)).toContain('web');});
 it('recommends business skills for entrepreneurship goals',()=>{expect(recommendSkills(['Business'],'entrepreneurship money','Build my own business').map(s=>s.id)).toContain('business');});
 it('provides three distinct suggestions',()=>{expect(new Set(recommendSkills([],'','Explore something new').map(s=>s.id)).size).toBe(3);});
});
describe('Learning progress',()=>{
 it('starts at zero and reaches 100 when every step is completed',()=>{expect(progressPercent([],6)).toBe(0);expect(progressPercent([0,1,2,3,4,5],6)).toBe(100);});
 it('counts a completed roadmap step once and ignores invalid steps',()=>{expect(progressPercent([0,0,1,8,-1],6)).toBe(33);});
 it('has six staged steps for each skill',()=>{skills.forEach(s=>expect(s.steps.length).toBe(6));});
});
