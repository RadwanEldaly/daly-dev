with open('src/content/site.ts', 'r', encoding='utf-8') as f:
    content = f.read()

interface_code = '''
export interface TeamMember {
  number: string;
  name: string;
  role: string;
  isPlaceholder?: boolean;
  placeholderText?: string;
  image?: string;
  initials?: string;
  badge?: string;
  specialties: string[];
}

export interface TeamSectionContent {
  badge: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
}
'''

# 1. Add interface definitions right before export interface SiteContentData
target1 = 'export interface SiteContentData {'
assert target1 in content, "target1 not found"
content = content.replace(target1, interface_code + '\n' + target1, 1)

# 2. Add team: TeamSectionContent; to SiteContentData
target2 = '  founder: {'
assert target2 in content, "target2 not found"
content = content.replace(target2, '  team: TeamSectionContent;\n  founder: {', 1)

# 3. Add team to ar
ar_team_block = '''    team: {
      badge: "فريق العمل المتخصص",
      title: "الكفاءات التقنية والتسويقية خلف نجاح مشاريعك",
      subtitle: "فريق عمل متكامل يجمع بين الهندسة البرمجية وتطوير المتاجر وإدارة الحملات الإعلانية لتحقيق أعلى نمو وعائد على الاستثمار لبيزنسك.",
      members: [
        {
          number: "01",
          name: "رضوان الدالي",
          role: "Founder · Web Developer",
          image: "/founder.webp",
          initials: "RE",
          badge: "مؤسس الاستوديو",
          specialties: ["Next.js & React", "Shopify Stores", "Web ERP Systems", "Code Architecture"],
        },
        {
          number: "02",
          name: "علي محمد",
          role: "Google Ads Manager",
          initials: "AM",
          badge: "متخصص معتمد",
          specialties: ["Google Search & PMax", "Conversion API (CAPI)", "ROAS Scaling", "Lead Generation"],
        },
        {
          number: "03",
          name: "أخصائي ميديا بايينج",
          role: "Media Buyer",
          isPlaceholder: true,
          placeholderText: "قريباً",
          initials: "MB",
          badge: "شاغر معتمد",
          specialties: ["Meta Ads (FB & IG)", "Audience Targeting", "Creative Testing", "Scale Strategies"],
        },
        {
          number: "04",
          name: "أخصائي إعلانات تيك توك",
          role: "TikTok Ads Specialist",
          isPlaceholder: true,
          placeholderText: "قريباً",
          initials: "TT",
          badge: "شاغر معتمد",
          specialties: ["TikTok Ads Manager", "Spark Ads & Trends", "E-Commerce Funnels", "Pixel Tracking"],
        },
      ],
    },
'''

target_ar_founder = '    founder: {\n      badge: "عن المطوّر",'
assert target_ar_founder in content, "target_ar_founder not found"
content = content.replace(target_ar_founder, ar_team_block + '    founder: {\n      badge: "عن المطوّر",', 1)

# 4. Add team to en
en_team_block = '''    team: {
      badge: "Specialized Studio Team",
      title: "The Engineering & Growth Specialists Driving Your Business",
      subtitle: "A dedicated studio team uniting high-performance software engineering with data-driven advertising to scale your business sustainably.",
      members: [
        {
          number: "01",
          name: "Radwan Eldaly",
          role: "Founder · Web Developer",
          image: "/founder.webp",
          initials: "RE",
          badge: "Studio Founder",
          specialties: ["Next.js & React", "Shopify Stores", "Web ERP Systems", "Code Architecture"],
        },
        {
          number: "02",
          name: "Ali Mohammed",
          role: "Google Ads Manager",
          initials: "AM",
          badge: "Certified Specialist",
          specialties: ["Google Search & PMax", "Conversion API (CAPI)", "ROAS Scaling", "Lead Generation"],
        },
        {
          number: "03",
          name: "Media Buyer Specialist",
          role: "Media Buyer",
          isPlaceholder: true,
          placeholderText: "Coming Soon",
          initials: "MB",
          badge: "Verified Role",
          specialties: ["Meta Ads (FB & IG)", "Audience Targeting", "Creative Testing", "Scale Strategies"],
        },
        {
          number: "04",
          name: "TikTok Ads Specialist",
          role: "TikTok Ads Specialist",
          isPlaceholder: true,
          placeholderText: "Coming Soon",
          initials: "TT",
          badge: "Verified Role",
          specialties: ["TikTok Ads Manager", "Spark Ads & Trends", "E-Commerce Funnels", "Pixel Tracking"],
        },
      ],
    },
'''

target_en_founder = '    founder: {\n      badge: "About the Developer",'
assert target_en_founder in content, "target_en_founder not found"
content = content.replace(target_en_founder, en_team_block + '    founder: {\n      badge: "About the Developer",', 1)

with open('src/content/site.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Successfully added team data to site.ts')
