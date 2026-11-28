import fs from "fs";
import path from "path";

export function renderPhpSite(tab: string = "home", feedbackMessage: string | null = null): string {
  const filePath = path.join(process.cwd(), "index.php");
  if (!fs.existsSync(filePath)) {
    return "<h1>index.php not found</h1>";
  }

  let content = fs.readFileSync(filePath, "utf-8");

  const validTabs = ["home", "news", "people", "research", "publications", "learning", "contact", "gallery", "weather"];
  const activeTab = validTabs.includes(tab) ? tab : "home";

  // 1. Remove initial PHP block up to <!DOCTYPE html>
  const docTypeIndex = content.indexOf("<!DOCTYPE html>");
  if (docTypeIndex !== -1) {
    content = content.substring(docTypeIndex);
  }

  // 2. Render particle background loop: <?php for ($i = 0; $i < 34; $i++): ... <?php endfor; ?>
  content = content.replace(/<\?php\s+for\s*\(\$i\s*=\s*0;\s*\$i\s*<\s*34;\s*\$i\+\+\):\s*[\s\S]*?<\?php\s+endfor;\s*\?>/g, () => {
    let html = "";
    for (let i = 0; i < 34; i++) {
      const pRandom = Math.sin(i * 92837.283) * 0.5 + 0.5;
      let color = "rgba(12, 35, 64, 0.22)";
      if (pRandom > 0.7) {
        color = "rgba(241, 122, 31, 0.22)";
      } else if (pRandom > 0.4) {
        color = "rgba(43, 147, 34, 0.22)";
      }
      const x = (pRandom * 100).toFixed(2);
      const y = ((Math.sin(i * 12345.67) * 0.5 + 0.5) * 100).toFixed(2);
      const size = ((Math.sin(i * 543.21) * 0.5 + 0.5) * 2.8 + 1.2).toFixed(2);
      const delay = ((Math.sin(i * 987.65) * 0.5 + 0.5) * 8).toFixed(2);
      const duration = ((Math.sin(i * 135.79) * 0.5 + 0.5) * 14 + 12).toFixed(2);

      html += `
        <div 
            class="absolute rounded-full" 
            style="
                position: absolute;
                left: ${x}%; 
                top: ${y}%; 
                width: ${size}px; 
                height: ${size}px; 
                background-color: ${color}; 
                box-shadow: 0 0 ${Number(size) * 1.5}px ${color}, 0 0 ${Number(size) * 3.5}px rgba(255, 255, 255, 0.9);
                animation: phpTwinkle ${duration}s infinite ease-in-out;
                animation-delay: ${delay}s;
            "
        ></div>`;
    }
    return html;
  });

  // Data sources matching index.php
  const activeScholars = [
    {
      initials: "SM",
      name: "Sagnik Mitra",
      desig: "Ph.D. Researcher (Expected Spring 2027)",
      inst: "IIT Indore",
      project: "Hexadic Tank Modelling",
      email: ["phd2001271007@iiti.ac.in"],
      image: "/assets/aistudio/image_028a1866.png"
    },
    {
      initials: "KS",
      name: "Kavita Singh",
      desig: "Ph.D. Researcher (Expected Autumn 2026)",
      inst: "IIT Indore",
      project: "Bioreactor design for industrial enzymes production",
      email: ["phd2001271007@iiti.ac.in"],
      image: "/assets/aistudio/WhatsApp_Image_2026-11-23_at_6.03.23_PM_f2434fb0.jpeg"
    },
    {
      initials: "RD",
      name: "Raveena Dhore",
      desig: "Ph.D. Researcher (Expected Autumn 2026)",
      inst: "IIT Indore",
      project: "Toxicity of Non-stick Cookware Under Indian Cooking Conditions",
      email: ["phd2001271006@iiti.ac.in"],
      image: "/assets/aistudio/image_59c2aec8.png",
      imagePos: "object-top scale-[1.8] origin-[50%_15%]"
    },
    {
      initials: "MR",
      name: "Duddugunta Mohanchaitanya Reddy",
      desig: "Ph.D. Researcher (Expected Summer 2027)",
      inst: "IIT Indore",
      project: "Plant–Microbiome–Soil (Kuṇapajala)",
      email: ["mscphd2301171012@iiti.ac.in"],
      image: "/assets/aistudio/image_f419bd6a.png"
    },
    {
      initials: "BG",
      name: "Buddhodev Ghosh",
      desig: "Ph.D. Researcher (Expected Summer 2029)",
      inst: "IIT Indore",
      project: "Traditional Rainfall Prediction Models of Bhārat",
      email: ["phd2501192002@iiti.ac.in"],
      github: "https://github.com/buddhodev/STL_IITI_Work",
      website: "https://buddhodev-ghosh-personal-website-920127654885.asia-southeast1.run.app/",
      image: "/assets/aistudio/image_4bc167c4.png"
    },
    {
      initials: "KK",
      name: "Katta Keerthana",
      desig: "Ph.D. Researcher (Expected Summer 2030)",
      inst: "IIT Indore",
      project: "Pest Management Using IKS Approaches",
      email: ["phd2501171011@iiti.ac.in"],
      image: "/assets/aistudio/WhatsApp_Image_2026-11-23_at_9.41.18_PM_8fc321ee.jpeg",
      imagePos: "object-[50%_15%] scale-[1.2] origin-[50%_18%]"
    },
    {
      initials: "CS",
      name: "Chandrabhan",
      desig: "M.Tech. Student (Expected Summer 2027)",
      inst: "IIT Indore",
      project: "Design and Fabrication of a Low-cost Automated FPLC System",
      email: ["mt2502171006@iiti.ac.in"],
      image: "/assets/aistudio/image_af37952c.png",
      imagePos: "object-[50%_30%] scale-[2.2] origin-[50%_30%]"
    },
    {
      initials: "SS",
      name: "Shashank Sanjay Shinde",
      desig: "M.Tech. Student (Expected Summer 2027)",
      inst: "IIT Indore",
      project: "Development of a Closed-Loop Insulin Delivery System Using a Continuous Glucose Monitor",
      email: ["mt2502171020@iiti.ac.in"],
      github: "https://github.com/theshash7-droid/vieward",
      image: "/assets/aistudio/image_1e2def4d.png"
    }
  ];

  const alumniList = [
    { initials: "AK", name: "Abhishek D. Kalbande", desig: "M.Sc. Student", current: "Symbiotec Zenfold Pvt. Ltd, Ujjain (M.P.)" },
    { initials: "SP", name: "Dr. Sonam Paliya", desig: "Post-Doctoral Fellow", current: "IIT Indore (Tenure: 2022–2023)" },
    { initials: "AJ", name: "Akshay Udaykumar Jangam", desig: "Junior Research Fellow (JRF)", current: "IIT Indore (Tenure: 2020–2024)" },
    { initials: "AA", name: "Ashlesha Alone", desig: "Junior Research Fellow (JRF)", current: "IIT Indore (Tenure: 2021–2022)" },
    { initials: "SW", name: "Steve White", desig: "Ph.D. Graduate (2023)", current: "CTO of Leachate Treatment Systems, USA" }
  ];

  // 3. Active Scholars Loop block replace
  content = content.replace(/<\?php[\s\S]*?\$activeScholars\s*=[\s\S]*?foreach\s*\(\$activeScholars\s+as\s+\$sch\)\s*\{[\s\S]*?\?>([\s\S]*?)<\?php\s*\}\s*\?>/g, () => {
    return activeScholars.map(sch => {
      const emailLinks = sch.email.map(em => `<a href="mailto:${em}" class="hover:text-st-blue transition-colors font-mono hover:underline break-all">${em}</a>`).join('');
      return `
      <div class="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between text-xs hover:shadow-md transition-all space-y-4">
          <div>
              ${sch.image ? `
              <div class="flex items-center gap-3.5">
                  <div class="h-14 w-14 sm:h-16 sm:w-16 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-white shrink-0">
                      <img src="${sch.image}" alt="${sch.name}" class="h-full w-full object-cover ${sch.imagePos || 'object-top'}" />
                  </div>
                  <div class="min-w-0">
                      <h5 class="font-bold text-blue-700 text-sm">${sch.name}</h5>
                      <p class="text-[10.5px] text-st-orange font-semibold uppercase tracking-wider mt-1">${sch.desig}</p>
                  </div>
              </div>` : `
              <div class="flex items-center justify-between gap-2">
                  <h5 class="font-bold text-blue-700 text-sm">${sch.name}</h5>
              </div>
              <p class="text-[10.5px] text-st-orange font-semibold uppercase tracking-wider mt-1">${sch.desig}</p>`}
              
              <div class="mt-3.5 pt-3 border-t border-slate-100 space-y-2.5">
                  <div class="flex items-start gap-2 text-[11px] text-slate-700 font-sans">
                      <i data-lucide="flask-conical" class="h-3.5 w-3.5 text-st-orange shrink-0 mt-0.5"></i>
                      <div>
                          <span class="font-bold text-slate-800">Project: </span>
                          <span class="text-slate-600 font-medium leading-relaxed">${sch.project}</span>
                      </div>
                  </div>
                  
                  <div class="flex items-start gap-2 text-[10.5px] text-slate-600 font-sans">
                      <i data-lucide="mail" class="h-3.5 w-3.5 text-st-blue shrink-0 mt-0.5"></i>
                      <div class="flex flex-col gap-1">
                          ${emailLinks}
                      </div>
                  </div>
                  ${sch.github ? `
                  <div class="flex items-center gap-2 text-[10.5px] text-slate-600 font-sans pt-1">
                      <i data-lucide="github" class="h-3.5 w-3.5 text-slate-800 shrink-0"></i>
                      <a href="${sch.github}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 font-medium hover:underline flex items-center gap-1">
                          <span>Research Code & Work Repository</span>
                          <i data-lucide="external-link" class="h-3 w-3 text-slate-400"></i>
                      </a>
                  </div>` : ''}
                  ${sch.website ? `
                  <div class="flex items-center gap-2 text-[10.5px] text-slate-600 font-sans pt-1">
                      <i data-lucide="globe" class="h-3.5 w-3.5 text-st-blue shrink-0"></i>
                      <a href="${sch.website}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 font-medium hover:underline flex items-center gap-1">
                          <span>Personal Website</span>
                          <i data-lucide="external-link" class="h-3 w-3 text-slate-400"></i>
                      </a>
                  </div>` : ''}
              </div>
          </div>
          
          <div class="flex items-center justify-between pt-3 border-t border-slate-100 text-[11px] text-slate-500 font-sans">
              <span class="inline-flex items-center gap-1.5 font-medium text-slate-600">
                  <i data-lucide="building" class="h-3.5 w-3.5 text-slate-400"></i>
                  ${sch.inst}
              </span>
              <span class="text-[9.5px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Active Scholar</span>
          </div>
      </div>`;
    }).join('');
  });

  // 4. Alumni Loop block replace
  content = content.replace(/<\?php[\s\S]*?\$alumniList\s*=[\s\S]*?foreach\s*\(\$alumniList\s+as\s+\$alum\)\s*\{[\s\S]*?\?>([\s\S]*?)<\?php\s*\}\s*\?>/g, () => {
    return alumniList.map(alum => `
      <div class="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between text-xs min-h-[7.5rem] hover:shadow-md transition-all">
          <div>
              <div class="flex items-center justify-between">
                  <h5 class="font-bold text-slate-800 text-sm">${alum.name}</h5>
              </div>
              <p class="text-[10px] text-slate-400 mt-1 font-semibold uppercase tracking-wider">${alum.desig}</p>
          </div>
          <span class="text-[11px] text-slate-600 bg-slate-50 border border-slate-200 px-2 py-1.5 rounded italic mt-3 block text-center font-sans font-light">
              ${alum.current}
          </span>
      </div>`).join('');
  });

  // Clean up any remaining PHP echo tags and control blocks cleanly
  content = content.replace(/<\?php\s+echo\s+date\("Y"\);\s*\?>/g, new Date().getFullYear().toString());
  content = content.replace(/<\?php\s+echo\s+\$activeTab;\s*\?>/g, activeTab);
  content = content.replace(/<\?php\s+if\s*\(\$feedbackMessage\):[\s\S]*?<\?php\s+endif;\s*\?>/g, () => {
    if (feedbackMessage) {
      return `<div class="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium mb-4">${feedbackMessage}</div>`;
    }
    return "";
  });

  // Remove generic stray PHP tags if any remain
  content = content.replace(/<\?php[\s\S]*?\?>/g, "");

  return content;
}
