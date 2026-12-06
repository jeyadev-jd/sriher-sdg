/**
 * UN SDG targets each goal page relates to (short labels, paraphrased from the UN
 * global indicator framework) and extra search vocabulary per goal: THE Impact
 * Rankings metric names and the long-tail terms people search for.
 */
export const targets: Record<number, [string, string][]> = {
  3: [
    ["3.1", "Reduce maternal mortality"], ["3.2", "End preventable deaths of newborns and children"],
    ["3.3", "End epidemics of TB, malaria and other communicable diseases"], ["3.4", "Reduce non-communicable diseases and promote mental health"],
    ["3.5", "Prevent substance abuse"], ["3.7", "Universal access to sexual and reproductive health care"],
    ["3.8", "Universal health coverage"], ["3.a", "Strengthen tobacco control"], ["3.c", "Grow and train the health workforce"],
  ],
  4: [
    ["4.3", "Equal access to affordable technical, vocational and tertiary education"], ["4.4", "Increase skills for decent work"],
    ["4.5", "Eliminate disparities and ensure inclusive access"], ["4.7", "Education for sustainable development and global citizenship"],
    ["4.a", "Inclusive, safe learning environments"], ["4.c", "Increase the supply of qualified teachers"],
  ],
  5: [
    ["5.1", "End discrimination against women and girls"], ["5.2", "Eliminate violence against women and girls"],
    ["5.4", "Value care work and promote shared responsibility"], ["5.5", "Women's full participation and leadership"],
    ["5.6", "Sexual and reproductive health and rights"], ["5.c", "Policies for gender equality and empowerment"],
  ],
  6: [
    ["6.1", "Safe and affordable drinking water for all"], ["6.2", "Adequate sanitation and hygiene"],
    ["6.3", "Improve water quality, treat and reuse wastewater"], ["6.4", "Increase water-use efficiency"],
    ["6.5", "Integrated water resources management"], ["6.6", "Protect and restore water ecosystems: lakes, wetlands, aquifers"],
    ["6.b", "Community participation in water management"],
  ],
  9: [
    ["9.1", "Quality, reliable, sustainable and resilient infrastructure"], ["9.3", "Access of small enterprises to finance and value chains"],
    ["9.4", "Upgrade infrastructure and industries for sustainability"], ["9.5", "Enhance research and upgrade technological capabilities"],
    ["9.b", "Domestic technology development, research and innovation"], ["9.c", "Access to information and communications technology"],
  ],
  13: [
    ["13.1", "Strengthen resilience to climate hazards and disasters"], ["13.2", "Integrate climate measures into policies and planning"],
    ["13.3", "Improve climate education, awareness and early warning"],
  ],
  17: [
    ["17.6", "International science and technology co-operation"], ["17.9", "Capacity building in developing countries"],
    ["17.14", "Policy coherence for sustainable development"], ["17.16", "Multi-stakeholder partnerships"],
    ["17.17", "Public, public-private and civil-society partnerships"], ["17.18", "Data availability and capacity"],
  ],
};

export const extraKeywords: Record<number, string[]> = {
  3: ["disease prevention", "improve health outcomes", "physical, mental and social wellbeing", "inclusive student and staff support services", "health-focused learning", "community engagement initiatives", "SDG 3 university", "good health and well-being university India", "THE Impact Rankings SDG 3", "community health outreach Chennai", "free medical camps Chennai", "eye camps", "cardiac camps", "mental health support students", "smoke-free campus", "tobacco cessation clinic", "health collaborations MoU", "shared sports facilities", "women's health screening", "mammography camp", "medical university Chennai", "teaching hospital sustainability"],
  4: ["education for sustainable development", "expanding access to quality education", "lifelong learning opportunities", "flexible pathways", "equity and inclusion", "sustainability in the curriculum", "SDG 4 university", "quality education university India", "THE Impact Rankings SDG 4", "free educational resources", "public lectures", "open access learning", "vocational training", "executive education Chennai", "online programmes CDOE", "fellowship programmes", "school outreach", "inclusive education policy", "lifelong learning measures", "first-generation students"],
  5: ["gender equity", "women and gender-diverse people", "systemic barriers to gender equality", "women's leadership", "prevention of sexual harassment", "under-represented disciplines", "SDG 5 university", "gender equality university India", "THE Impact Rankings SDG 5", "women's access schemes", "women's mentoring", "maternity policy university", "paternity leave policy", "childcare crèche campus", "lactation room", "internal complaints committee", "equal opportunity cell", "transgender policy", "women applicants tracking", "women graduation rate", "women in medicine"],
  6: ["sustainable management of water", "water efficiency", "water quality", "water security", "water resilience", "reduce water consumption", "stormwater reuse", "wetland restoration", "SDG 6 university", "clean water and sanitation university India", "THE Impact Rankings SDG 6", "water consumption measurement", "combined effluent treatment plant", "sewage treatment campus", "treated water reuse",  "recycled water flushing HVAC", "rainwater harvesting campus", "recharge pits", "aquifer pond", "free drinking water campus", "lake restoration Chennai", "water-wise planting", "sensor taps dual flush"],
  9: ["build resilient infrastructure", "promote inclusive and sustainable industrialisation", "foster innovation", "SDG 9 university", "SDG 9 university India", "industry innovation and infrastructure university Chennai", "THE Impact Rankings SDG 9", "THE Sustainability Impact Ratings SDG 9", "research income from industry", "university spin-offs", "patents citing university research", "industry-academia collaboration India", "healthcare innovation Chennai", "medical university innovation India", "BIRAC BioNEST incubator", "SRIIF incubation", "Student Venture Development Program", "health-tech start-ups Chennai", "Agentic AI digital health centre", "Generative AI in healthcare certification", "robotic surgery training Chennai", "clinical skills and simulation lab", "VR simulation lab medical education", "patent awareness training", "technology transfer awareness", "GLP accredited preclinical centre India", "MSME IDEA Hackathon", "Tech Expo SRET", "Med-Tech Project Contest", "digital health app Meduora", "Make in India medtech", "Startup India healthcare"],
  13: ["urgent action to combat climate change", "climate resilience", "climate adaptation", "climate mitigation", "reduce greenhouse gas emissions", "living laboratory", "climate risk", "climate change impacts", "SDG 13 university", "climate action university India", "THE Impact Rankings SDG 13", "low-carbon energy measurement", "energy audit university", "climate action plan university", "carbon neutral campus target", "wind power", "biogas plant", "electric campus shuttle", "air quality monitoring station", "climate and health research", "disaster preparedness", "flood relief camp", "tree plantation drive", "Green Champion Award"],
  17: ["local and global partnerships", "cross-sector collaboration", "collaborates with governments, industry and community organisations", "shared knowledge and innovation", "international academic exchange", "sustainability leadership", "SDG 17 university", "partnerships for the goals university India", "THE Impact Rankings SDG 17", "international research collaboration", "government policy engagement", "cross-sector dialogue", "NGO collaboration", "international data collection", "best practice sharing", "education for the SDGs", "SDG outreach", "MoU international universities", "simulation workshop", "global health partnerships"],
};
