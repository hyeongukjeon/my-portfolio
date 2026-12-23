/**
 * Project data — single source of truth.
 *
 * Each project has an optional `sections` array for the detail page. Optional
 * header fields: `team` and `role` (strings) and `recognition` (array of
 * strings — awards, exhibitions, publications).
 * Section types:
 *   { type: 'image',                  src, alt, size?, caption? }
 *   { type: 'image-pair',             left: { src, alt, caption? }, right: { src, alt, caption? }, size? }
 *   { type: 'image-row',              images: [{ src, alt, caption? }], aspect?: 'original', size? }
 *   { type: 'text',                   heading?, body }
 *   { type: 'image-left-text-right',  image: { src, alt, caption? }, heading?, body, size? }
 *   { type: 'text-left-image-right',  image: { src, alt, caption? }, heading?, body, size? }
 *   { type: 'quote',                  body, attribution? }
 *
 * `size` ('full' | 'medium' | 'small') sets how much of the screen an image may
 * take; every size keeps the image and its caption on one screen. Use 'full'
 * (the default; rows default to 'small') for key renders and drawings, and
 * smaller sizes for supporting diagrams.
 */

const projects = [
  {
    id: 0,
    slug: 'negotiation-city',
    title: 'Negotiation City',
    year: '2024',
    program: 'Urban Design',
    category: 'Urban Design',
    location: 'Seoul, Korea',
    thumbnail: '/images/projects/negotiation-city/cover.webp',
    team: 'Hyeonguk Jeon, Soyun Park, Inseo Cho',
    recognition: [
      'Grand Prize — 2024 Urban Design Works Exhibition, Urban Design Institute of Korea',
      'Honorable Mention — Form Follows Life, Non Architecture (2024)',
      'Honorable Mention — Infinite Realities 2024, Archiol Competitions',
      'Published in Robust Compact City, SNU Urban Design Studio 1 (2024)',
    ],
    description:
      "Negotiation City explores the contested boundaries between public and private space in Seoul's rapidly transforming urban fabric. The project proposes a series of negotiated thresholds between institutions, residents, and infrastructure.",
    sections: [
      // 1. Hero Cover Image (Main 1 render, Full width)
      {
        type: 'image',
        src: '/images/projects/negotiation-city/cover.webp',
        alt: 'Negotiation City — Main Perspective 1',
        size: 'full',
      },

      // 2. The Problem + Concept Diagram (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Traditional Planning Limitations',
        body: "As cities have developed into complex, living organisms, traditional urban planning has evolved mostly based on 2D zoning models like the Garden City, Neighbourhood Unit, and Super Block. While iconic in their respective eras, new desires continually emerge in city life, causing these static frameworks to fail. Merely layering new requirements onto rigid 2D plans falls short of creating a truly adaptive city for everyone.",
        image: {
          src: '/images/projects/negotiation-city/concept_diagram.webp',
          alt: 'Concept Diagram',
          caption: 'Critique of traditional 2D zoning and evolution of urban desires.',
        }
      },

      // 3. The Response + Concept Vertical (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'The Response',
        body: "We believe urban planning must anticipate and integrate the ever-changing desires of residents right from the initial planning stage. We propose two core concepts: a physical concept where various programs interlock like Tetris blocks to create complex forms, and a system concept where the city immediately responds to residents' needs, fostering continuous negotiation among stakeholders to shape an ideal environment.",
        image: {
          src: '/images/projects/negotiation-city/concept_vertical.webp',
          alt: 'Concept Vertical representation',
          caption: 'Concept: Physical interlocking forms and responsive systems.',
        }
      },

      // 4. Modular & Sunlight (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/negotiation-city/modular_system.webp',
          alt: 'Modular System',
          caption: 'Physical modularity - interlocking program blocks.',
        },
        right: {
          src: '/images/projects/negotiation-city/sunlight_analysis.webp',
          alt: 'Sunlight analysis diagram',
          caption: 'Solar exposure and microclimate performance mapping.',
        }
      },

      // 5. Rule Book & Scenario (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/negotiation-city/rule_book.webp',
          alt: 'Rule Book',
          caption: 'Negotiation Rule Book for stakeholders.',
        },
        right: {
          src: '/images/projects/negotiation-city/scenario.webp',
          alt: 'Scenario',
          caption: 'Urban expansion and spatial negotiation scenario.',
        }
      },

      // 6. Isometric System Overview (Full width)
      {
        type: 'image',
        src: '/images/projects/negotiation-city/system_axonometric.webp',
        alt: 'System Axonometric',
        size: 'full',
        caption: '3D zoning grid and modular infrastructure connection.',
      },

      // 7. Main 2 Render (Full width)
      {
        type: 'image',
        src: '/images/projects/negotiation-city/main_2.webp',
        alt: 'Negotiation City — Main Perspective 2',
        size: 'full',
        caption: 'Interconnected timber modules forming complex, high-density residential and community clusters.',
      },

      // 8. Project Quote/Manifesto
      {
        type: 'quote',
        body: "A city that immediately responds to residents' needs, where every building mass is shaped through ongoing collaboration and negotiation based on stakeholders' interests.",
        attribution: 'Negotiation City Manifesto',
      },

      // 9. Program Section (Medium centered)
      {
        type: 'image',
        src: '/images/projects/negotiation-city/program_section.webp',
        alt: 'Program Section',
        size: 'medium',
        caption: 'Program section — vertical distribution of residential, commercial, and public functions.',
      },

      // 10. Main Section (Medium centered)
      {
        type: 'image',
        src: '/images/projects/negotiation-city/main_section.webp',
        alt: 'Main Section',
        size: 'medium',
        caption: 'Main section — timber modular structures and interconnected skywalks.',
      },

      // 11. View 1 Render (Medium centered)
      {
        type: 'image',
        src: '/images/projects/negotiation-city/view_1.webp',
        alt: 'View 1 perspective rendering',
        size: 'medium',
        caption: 'Street-level perspective showing modular connections and public spaces.',
      },

      // 12. View 2 & View 3 (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/negotiation-city/view_2.webp',
          alt: 'View 2',
          caption: 'Timber module facade and structural detailing.',
        },
        right: {
          src: '/images/projects/negotiation-city/view_3.webp',
          alt: 'View 3',
          caption: 'Elevated green pathways connecting modules across blocks.',
        }
      },
    ],
  },
  {
    id: 1,
    slug: 'yongsan-riverway',
    title: 'Yongsan Riverway',
    year: '2024',
    program: 'Urban Design',
    category: 'Urban Design',
    location: 'Seoul, Korea',
    thumbnail: '/images/projects/yongsan-riverway/cover_2026.webp',
    team: 'Hyeonguk Jeon, Sanghoon Byun',
    recognition: [
      'Excellence Award — 2nd Urban Design Works Exhibition, Urban Design Institute of Korea (2025)',
    ],
    description:
      'Yongsan Riverway reimagines the post-industrial waterfront of Yongsan as a continuous ecological corridor linking the Han River to the city center, utilizing district waste heat and data center integration.',
    sections: [
      // 1. Hero Cover Image (Full width)
      {
        type: 'image',
        src: '/images/projects/yongsan-riverway/cover_2026.webp',
        alt: 'Yongsan Riverway — Waterfront perspective',
        size: 'full',
      },

      // 2. Introduction Text
      {
        type: 'text',
        heading: 'The Concept',
        body: 'This project started with the vision of creating a large-scale tourism district in Yongsan, right where the Mancho Stream meets the Han River. Focusing on the revitalization of the Mancho Stream, the design envisions a sustainable waterfront development seamlessly integrated with the Han River. The design utilizes advanced energy systems like data centers and district cooling technologies to meet rising data processing demands, while recycling waste heat for district heating and cooling systems.'
      },

      // 3. Waterfront Precedents Intro
      {
        type: 'text',
        heading: 'Waterfront Precedents',
        body: 'We analyzed key global waterfront models — Seoul, Paris, London, Hamburg, Amsterdam, and Copenhagen — to understand how historic cities leverage rivers and canals as public resources. The design applies these lessons to create a continuous ecological and community connection.'
      },

      // 4. Case Studies (6 in a row)
      {
        type: 'image-row',
        images: [
          {
            src: '/images/projects/yongsan-riverway/case_seoul.webp',
            alt: 'Seoul',
            caption: 'Seoul',
          },
          {
            src: '/images/projects/yongsan-riverway/case_paris.webp',
            alt: 'Paris',
            caption: 'Paris',
          },
          {
            src: '/images/projects/yongsan-riverway/case_london.webp',
            alt: 'London',
            caption: 'London',
          },
          {
            src: '/images/projects/yongsan-riverway/case_hamburg.webp',
            alt: 'Hamburg',
            caption: 'Hamburg',
          },
          {
            src: '/images/projects/yongsan-riverway/case_amsterdam.webp',
            alt: 'Amsterdam',
            caption: 'Amsterdam',
          },
          {
            src: '/images/projects/yongsan-riverway/case_copenhagen.webp',
            alt: 'Copenhagen',
            caption: 'Copenhagen',
          },
        ]
      },

      // 7. Concept Drawing (Medium centered)
      {
        type: 'image',
        src: '/images/projects/yongsan-riverway/concept_drawing.webp',
        alt: 'Final Concept Drawing',
        size: 'medium',
        caption: 'Conceptual scheme integrating waterfront circulation and river flow.',
      },

      // 8. Site & Infrastructure (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Infrastructure & Site',
        body: 'By transforming the Mancho Stream into a functional and ecological corridor, the project enhances biodiversity while creating vibrant public spaces within each designated zone. This water network serves as the spine of the site\'s public infrastructure, acting as a catalyst for social and environmental interaction. Program distribution is carefully planned taking into account Floor Area Ratio (FAR), energy efficiency, and the unique character of each zone.',
        image: {
          src: '/images/projects/yongsan-riverway/site_analysis.webp',
          alt: 'Site Analysis Map',
          caption: 'Site analysis mapping transportation networks and energy distribution.',
        }
      },

      // 9. Gangbyeonbuk-ro Connection + Map (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Overcoming Barriers',
        body: 'An elevated connector spanning Gangbyeonbuk-ro resolves the existing physical disconnection between the city center and the waterfront. This pedestrian deck serves as a hub for public activities and community space, integrating dynamic programs to ensure physical and social connectivity.',
        image: {
          src: '/images/projects/yongsan-riverway/transportation_map.webp',
          alt: 'Seoul Transportation Map',
          caption: 'Regional transport connections linking the site to the urban core.',
        }
      },

      // 10. Massing Process Diagrams 1 & 2 (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/yongsan-riverway/mass_1.webp',
          alt: 'Mass Process Diagram 1',
          caption: 'Step 1: Volumetric programming based on zoning grid.',
        },
        right: {
          src: '/images/projects/yongsan-riverway/mass_2.webp',
          alt: 'Mass Process Diagram 2',
          caption: 'Step 2: Carving pathways for wind and visual corridors.',
        },
        size: 'medium',
      },

      // 11. Massing Process Diagrams 3 & 4 (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/yongsan-riverway/mass_3.webp',
          alt: 'Mass Process Diagram 3',
          caption: 'Step 3: Staggering levels to maximize solar exposure.',
        },
        right: {
          src: '/images/projects/yongsan-riverway/mass_4.webp',
          alt: 'Mass Process Diagram 4',
          caption: 'Step 4: Landscape integration and green roof systems.',
        },
        size: 'medium',
      },

      // 12. Skyline Elevation (Full width)
      {
        type: 'image',
        src: '/images/projects/yongsan-riverway/skyline.webp',
        alt: 'Skyline Elevation Diagram',
        size: 'full',
        caption: 'Riverfront skyline elevation highlighting stepped building masses and vertical gardens.',
      },

      // 13. Plot Plan Layout (Full width)
      {
        type: 'image',
        src: '/images/projects/yongsan-riverway/plot_plan.webp',
        alt: 'Plot Plan Layout',
        size: 'full',
        caption: 'Plot plan showing pedestrian paths, water inlets, and building footprints.',
      },

      // 14. Quote/Vision Statement
      {
        type: 'quote',
        body: 'Ecological sustainability, urban resilience, and enhanced connectivity combined to transform the site into a forward-looking tourism hub.',
        attribution: 'Yongsan Riverway Vision',
      },

      // 15. Zone Renderings 1 & 2 (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/yongsan-riverway/zone_1.webp',
          alt: 'Zone 1 Perspective',
          caption: 'Zone 1: Urban park and public commercial promenade.',
        },
        right: {
          src: '/images/projects/yongsan-riverway/zone_2.webp',
          alt: 'Zone 2 Perspective',
          caption: 'Zone 2: Data center cooling ponds and ecological wetlands.',
        }
      },

      // 16. Zone Rendering 3 (Medium centered)
      {
        type: 'image',
        src: '/images/projects/yongsan-riverway/zone_3.webp',
        alt: 'Zone 3 Perspective',
        size: 'medium',
        caption: 'Zone 3: Public cultural plaza and Han River observation deck.',
      },
    ],
  },
  {
    id: 2,
    slug: 'living-loop',
    title: 'Living Loop',
    year: '2023',
    program: 'Collective Housing & Waste Infrastructure',
    category: 'Architecture',
    location: 'Seoul, Korea',
    thumbnail: '/images/projects/living-loop/main_render_2026.webp',
    recognition: [
      'Exhibited — UIA 2023 Copenhagen Global Student Summit',
      'Paper — Proceedings of the Design Conference of AIK, 2023 Vol.41 No.2',
    ],
    description:
      'Living Loop is a sustainable apartment prototype that integrates high-density collective housing with decentralized waste-to-energy infrastructure, proposing a circular ecology for Central Seoul.',
    sections: [
      // 1. Hero Cover Image (Full width)
      {
        type: 'image',
        src: '/images/projects/living-loop/main_render_2026.webp',
        alt: 'Living Loop — night rendering',
        size: 'full',
      },

      // 2. Agenda (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Climate Adaptation',
        body: 'Climate change is one of the most critical challenges facing the world today. Architects and urban planners are making diverse efforts to reduce carbon footprints, and policies for sustainable building design are becoming increasingly essential.\n\nResponding to the theme of "Climate Adaptation" at the UIA Global Student Summit, this project proposes a new apartment prototype that integrates collective housing — Korea\'s most common residential type — with local waste processing facilities to mitigate environmental impacts.',
        image: {
          src: '/images/projects/living-loop/slide_01.webp',
          alt: 'Vertical collage diagram',
          caption: 'Vertical collage: combining housing and infrastructure.',
        }
      },

      // 3. Korea's Landfill Crisis (Image Pair + Text)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/living-loop/slide_02_map.webp',
          alt: 'Korea landfill map',
          caption: 'Landfill distribution across South Korea.',
        },
        right: {
          src: '/images/projects/living-loop/slide_02_diagram.webp',
          alt: 'Methane gas emission diagram',
          caption: 'Conventional landfill methane gas generation process.',
        }
      },
      {
        type: 'text',
        heading: 'Korea\'s Landfill Crisis',
        body: 'The map of South Korea indicates waste landfill sites across the country. Light blue marks landfills equipped with resource-recovery facilities to convert waste into energy, while dark blue represents sites operating without such facilities. A significant number of landfills lack resource-recovery systems due to high construction costs.\n\nConsequently, many landfills located in mountainous areas release methane gas directly into the atmosphere, accelerating global warming.',
      },

      // 4. Seoul's Waste Challenge (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Seoul\'s Waste Challenge',
        body: 'Seoul, a metropolis of 10 million people, generates 4 million tons of waste annually (approximately 11,000 tons per day). Currently, this waste is transported to the Incheon Metropolitan Landfill, located 1.5 hours away, raising concerns about transportation costs and efficiency.\n\nAs the Incheon landfill nears its maximum capacity, Seoul faces the urgent need for a new waste management solution. Simply finding another remote landfill site is not a sustainable answer.',
        image: {
          src: '/images/projects/living-loop/slide_03.webp',
          alt: 'Seoul waste disposal map and charts',
          caption: 'Analysis of waste generation in Seoul\'s districts.',
        }
      },

      // 5. Concept Flowchart (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Decentralized Circulation',
        body: 'Waste is categorized into household, industrial, and construction waste. Conventionally, all waste is collected, sorted at centralized facilities, and then recycled, landfilled, or incinerated.\n\nBy introducing a decentralized waste circulation and recovery system within the city center, we can process waste locally from collection to electricity generation. Integrating this infrastructure directly into collective housing forms a closed-loop system, running from waste disposal to power generation.',
        image: {
          src: '/images/projects/living-loop/slide_04.webp',
          alt: 'Decentralized waste disposal flowchart',
          caption: 'Closed-loop system process flowchart.',
        }
      },

      // 6. Project Quote/Manifesto
      {
        type: 'quote',
        body: 'Living Loop represents a sustainable vision for collective housing 100 years from now, transforming municipal waste management into community-centric infrastructure.',
        attribution: 'UIA 2023 Copenhagen Global Student Summit',
      },

      // 7. Vertical Landfill Prototype (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'The Vertical Landfill Block',
        body: 'We explored which residential typology would be most suitable to integrate with this decentralized system, and selected the high-rise apartment block — the representative housing type in South Korea. By leveraging the verticality inherent in apartment typology, we propose a new prototype: a "Vertical Landfill" integrated with high-rise apartments.',
        image: {
          src: '/images/projects/living-loop/slide_05.webp',
          alt: 'Korea residential typology diagram',
          caption: 'Korean residential typology analysis and statistics.',
        }
      },

      // 8. Site Context: Eunma (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Site Context: Eunma Apartment',
        body: 'The project is sited at the Eunma Apartment complex in Gangnam, a high-density district with significant waste output. Built 44 years ago, this aging complex is currently planning a major redevelopment. We propose Eunma as the first prototype site, establishing a model that can be applied to other aging, high-density residential complexes throughout Seoul facing redevelopment.',
        image: {
          src: '/images/projects/living-loop/slide_06.webp',
          alt: 'Eunma Apartment site context map',
          caption: 'Eunma Apartment context map, Gangnam, Seoul.',
        }
      },

      // 9. Program & Density Revitalization (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Redistributing Vitality',
        body: 'Eunma Apartment is currently a massive complex composed of 4,424 units across two layout types. Despite its prime location, the aging infrastructure has led to a declining occupancy rate. However, the commercial center, Eunma Sangga, remains highly active.\n\nBy analyzing the program distribution of Eunma Sangga, this master plan redistributes these commercial and community spaces throughout the new residential prototype to revitalize the entire neighborhood.',
        image: {
          src: '/images/projects/living-loop/slide_07.webp',
          alt: 'Eunma Apartment site current condition layout',
          caption: 'Existing Eunma layout and Eunma Sangga commercial ratios.',
        }
      },

      // 10. Apartment Unit Analysis (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Revising the Unit Plan',
        body: 'The current unit configurations of Eunma Apartment are adapted into modern tower-type layouts. Through refined unit clustering and structural core planning, the new prototype establishes flexible, efficient housing plans suitable for vertical living.',
        image: {
          src: '/images/projects/living-loop/slide_08.webp',
          alt: 'Existing vs proposed unit plans comparison',
          caption: 'Existing unit plans vs. proposed modular unit tower layouts.',
        }
      },

      // 11. Drawings: Massing Process (Medium centered)
      {
        type: 'image',
        src: '/images/projects/living-loop/slide_09.webp',
        alt: 'Massing process and service piping',
        size: 'medium',
        caption: 'Massing process, service pipe integration, and functional layers.',
      },
      {
        type: 'text',
        heading: 'The Language of Pipes',
        body: 'The building massing is designed to facilitate local waste recovery. Waste and graywater travel through visible Waste Chute, Plumbing, and Handrail pipes to the integrated Energy Factory. In line with modern residential trends, community amenities are placed on intermediate and upper levels. Residents can observe the waste-to-energy conversion process directly from public gardens, turning structural services into an architectural language that shapes the facade.',
      },

      // 12. Drawings: Oblique Floor Plans (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Oblique Plan Analysis',
        body: 'Each residential floor comprises four units. Residents sort their waste in the chute room next to the vertical core, dropping it directly into the Waste Chute to travel down to the Energy Factory.\n\nWastewater moves through plumbing pipes to the drainage tank for purification, converting it into recycled water for gardens and household flushing.',
        image: {
          src: '/images/projects/living-loop/slide_10.webp',
          alt: 'Oblique isometric floor plan cut section',
          caption: 'Oblique isometric view of the residential and service core levels.',
        }
      },

      // 13. Factory Layer & Community Space (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'The Energy Factory & Public Domain',
        body: 'The structural layering places the Energy Factory beneath public outdoor auditoriums and gardens, creating a harmonious public realm. Spacing out residential units allows vertical greenery to grow across terraces. The Energy Factory is integrated with gardens and community areas, making it a place of education and social gathering rather than a hidden utility.',
        image: {
          src: '/images/projects/living-loop/factory_render.webp',
          alt: 'Energy factory rendering with public outdoor auditorium',
          caption: 'The Factory layer: waste-to-energy facilities beneath public community levels.',
        }
      },

      // 14. Garden Level View (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Community Gardens',
        body: 'A close-up view of the garden levels showing the interaction between residential spaces, structural columns, and landscaped spaces. Terraced balconies allow residents to grow private gardens, utilizing compost and soil generated as byproducts of the landfill capsule\'s treatment process.',
        image: {
          src: '/images/projects/living-loop/garden_render.webp',
          alt: 'Garden level close-up perspective render',
          caption: 'Integrated gardens and public spaces in the middle of towers.',
        }
      },

      // 15. Master Plan Layout (Medium Image)
      {
        type: 'image',
        src: '/images/projects/living-loop/master_plan.webp',
        alt: 'Master plan overview render',
        size: 'medium',
        caption: 'Aerial master plan showing the configuration of tower types and public open spaces.',
      },

      // 16. Underground Connection (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Pedestrian Flow & Ground Plane',
        body: 'The ground level features open pedestrian connections, linking the residential towers with the surrounding public spaces. The column grid opens up to allow free pedestrian movement under the towers, keeping the ground plane completely permeable.',
        image: {
          src: '/images/projects/living-loop/under_render.webp',
          alt: 'Ground level pedestrian pathways render',
          caption: 'Ground floor plaza: fluid pedestrian paths beneath pilotis towers.',
        }
      },
    ],
  },
  {
    id: 3,
    slug: 'sewoon-modular-urbanism',
    title: 'Sewoon Modular Urbanism',
    year: '2026',
    program: 'Adaptive Reuse / Urban Design',
    category: 'Architecture',
    location: 'Seoul, Korea',
    thumbnail: '/images/projects/sewoon/cover.webp',
    description:
      'Rather than demolishing Sewoon Sangga, this project preserves the 1km megastructure and clears its surroundings to restore the severed Jongmyo-Namsan green axis. Data-driven density mapping determines building massing, program distribution, and a pixelated modular grid. The result is a continuous landscape-park where industry, housing, and public space coexist around the clock.',
    sections: [
      // 1. Hero Cover Image (Full width)
      {
        type: 'image',
        src: '/images/projects/sewoon/cover.webp',
        alt: 'Sewoon Modular Urbanism — aerial perspective',
        size: 'full',
      },

      // 2. The Problem + Regional Analysis Map (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'The Problem',
        body: 'Sewoon Sangga sits at the center of Seoul, stretching 1km through the urban core. Despite its strategic position at the intersection of five metro lines, it remains severed from the city — a relic left in limbo for decades while Seoul debated what to do with its aging megastructure.',
        image: {
          src: '/images/projects/sewoon/regional_analysis.webp',
          alt: 'Regional analysis — transit nodes and green space distribution',
          caption: 'Regional transit nodes and green space connectivity.',
        }
      },

      // 3. Layer Analysis + Site Analysis Diagram (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Layer Analysis',
        body: 'The site was examined through three analytical layers. First, green and open spaces: a north-south green axis running from Jongmyo to Namsan passes directly through the site. Second, commercial activity and population density: tourist zones, densely populated areas, and deep commercial hinterlands. Third, solar exposure and road conditions: Cheonggyecheon crosses east-west, and southern solar access is favorable.',
        image: {
          src: '/images/projects/sewoon/site_analysis.webp',
          alt: 'Three-layer site analysis',
          caption: 'Analytical layers: green, commercial, and road conditions.',
        }
      },

      // 4. The Green Deficit + Building Age (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'The Green Deficit',
        body: 'The area around the site ranks near the bottom citywide in green coverage. Jongno 1·2·3·4-ga-dong appears to have 29% greenery on paper, but this includes Jongmyo Shrine and the foothills of Bugaksan — the site itself is virtually devoid of any green space. This is the most green-deficient zone in central Seoul, and this is where the project begins.',
        image: {
          src: '/images/projects/sewoon/building_age.webp',
          alt: 'Building age and green ratio analysis',
          caption: 'Building age survey and green ratio distribution.',
        }
      },

      // 5. Inverting the Plan + Vision Rendering (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Inverting the Plan',
        body: "Seoul's current plan demolishes Sewoon Sangga and inserts a linear park, then surrounds it with high-rise redevelopment. This approach erases sixty years of accumulated industrial ecology and traps greenery along the central axis while high-rise walls block public access from surrounding streets.\n\nOur approach inverts this logic. The megastructure is preserved; its surroundings are cleared. The cleared land becomes park. Sewoon Sangga is redefined as a new urban platform within that park.",
        image: {
          src: '/images/projects/sewoon/vision.webp',
          alt: 'Project vision — Jongmyo to Namsan green axis restoration',
          caption: 'Restoring the severed green axis with Sewoon as its living core.',
        }
      },

      // 6. Project Quote/Manifesto
      {
        type: 'quote',
        body: 'A park that is not empty. A commercial district that is not closed. A city where industry and green space coexist on a sixty-year-old axis, reconnecting Jongmyo to Namsan.',
        attribution: 'Project Vision Statement',
      },

      // 7. Concept Diagram (Medium centered)
      {
        type: 'image',
        src: '/images/projects/sewoon/concept_diagram.webp',
        alt: 'Concept diagram',
        size: 'medium',
        caption: 'Concept diagram — preserve the megastructure, clear the periphery, restore the axis.',
      },

      // 8. Data-Driven Density Intro Text
      {
        type: 'text',
        heading: 'Data-Driven Density',
        body: "To determine program types and building density logically, three evaluation axes were established: openness, commerciality (mapped via QGIS), and accessibility to transit nodes. A weighted matrix scores each axis from 0 to 1. Positive weights increase density in active commercial zones; negative weights reduce density near transit hubs to maintain pedestrian flow. The resulting density map becomes the foundation for all subsequent massing and program placement.",
      },

      // 9. Data Analysis & Processing (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/sewoon/data_analysis.webp',
          alt: 'Data analysis — openness, commerciality, accessibility',
          caption: 'Openness, commerciality, and accessibility axes.',
        },
        right: {
          src: '/images/projects/sewoon/data_process.webp',
          alt: 'Data processing and weighted matrix',
          caption: 'Weighted matrix (red = high density, blue = low).',
        }
      },

      // 10. Density Result Map (Medium centered)
      {
        type: 'image',
        src: '/images/projects/sewoon/data_conclusion.webp',
        alt: 'Final density distribution',
        size: 'medium',
        caption: 'Final density distribution — darker tones indicate higher building density, lighter tones indicate open space.',
      },

      // 11. Design Rules Intro Text
      {
        type: 'text',
        heading: 'Design Rules',
        body: "The design operates through spatial rules. Primary transit nodes are connected by open space. High-density areas incorporate sunken courts for daylighting. Where massing meets roads or waterways, ground-level pass-throughs are permitted. Existing Sewoon industries are placed adjacent to the megastructure, while peripheral programs reference the commercial character of the facing street.",
      },

      // 12. Design Rules & circulation maps (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/sewoon/design_process.webp',
          alt: 'Design process — node connections and open space',
          caption: 'Programmatic placement and node network.',
        },
        right: {
          src: '/images/projects/sewoon/design_process_2.webp',
          alt: 'Pedestrian circulation hierarchy',
          caption: 'Pedestrian loops, secondary paths, and rooftop circulation.',
        },
      },

      // 13. Pixelated Grid (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Pixelated Grid',
        body: 'Applying data-driven curves to the site required a method of regularization. A 10m base grid was established across the site, allowing curved density surfaces to be discretized into stackable modules measuring 10m × 10m × 3m.',
        image: {
          src: '/images/projects/sewoon/grid.webp',
          alt: '10m grid system and form generation',
          caption: 'Discretizing curved density surfaces into modular building blocks.',
        }
      },

      // 14. Module Types & Program Distribution (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/sewoon/module_types.webp',
          alt: 'Module typology — mass, stair, and paving',
          caption: 'Module catalogue — mass modules, three stair types, and paving variations.',
        },
        right: {
          src: '/images/projects/sewoon/program.webp',
          alt: 'Program distribution',
          caption: 'Program distribution — modules accommodate varied interior programs and exterior plazas.',
        },
      },

      // 16. 24-Hour Sewoon + Housing (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: '24-Hour Sewoon',
        body: "To keep the district active 24/7, floors 2–4 of the megastructure are converted into compact housing units (5m-wide modules) for young workers and local employees. Ground floors host community programs, and the upper floors (5–8) are removed to create a public rooftop green space.",
        image: {
          src: '/images/projects/sewoon/24h_sewoon.webp',
          alt: '24-hour activation — housing and community programming',
          caption: 'Residential units in floors 2–4 sustain continuous district activity.',
        }
      },

      // 17. Housing Module Desc (Medium centered)
      {
        type: 'image',
        src: '/images/projects/sewoon/housing_module_desc.webp',
        alt: 'Housing module detail',
        size: 'medium',
        caption: 'Housing module — 5m-wide units combine into terraced dwelling clusters.',
      },

      // 18. Zoning & Masterplan (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/sewoon/landuse.webp',
          alt: 'Land use plan',
          caption: 'Landuse plan: commercial periphery, residential megastructure, rooftop green.',
        },
        right: {
          src: '/images/projects/sewoon/masterplan.webp',
          alt: 'Masterplan',
          caption: 'Masterplan — landscape-park connecting metro stations and public programs.',
        }
      },

      // 19. Plan & Section + Plan (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Plan & Section',
        body: 'Differentiated paving guides pedestrian entry into buildings. Commercial programs are positioned at high-visibility outer boundaries, while vertical cores inside the masses link floor levels directly to the rooftop garden.',
        image: {
          src: '/images/projects/sewoon/plan.webp',
          alt: 'Floor plan detail',
          caption: 'Ground floor plan detailing pedestrian transition.',
        }
      },

      // 20. Section Diagram (Full width)
      {
        type: 'image',
        src: '/images/projects/sewoon/section.webp',
        alt: 'Building section',
        size: 'full',
        caption: 'Building section highlighting spatial mixing, cores, and rooftop greenery.',
      },

      // 21. Isometric Perspective (Full width)
      {
        type: 'image',
        src: '/images/projects/sewoon/iso.webp',
        alt: 'Isometric perspective — Sewoon district overview',
        size: 'full',
        caption: 'Isometric view — the Jongmyo-Namsan green axis restored, with Sewoon Sangga as its living core.',
      },
    ],
  },
  {
    id: 4,
    slug: 'genospa',
    title: 'GenoSpa',
    year: '2022',
    program: 'Student Residence / Wellness',
    category: 'Architecture',
    location: 'Genoa, Italy',
    thumbnail: '/images/projects/genospa/cover.webp',
    description:
      "GenoSpa adapts student housing to Genoa's steep terrain by turning circulation into a sequence of shared stairs, terraces, study spaces, and gardens. A spa at the lower level anchors the residence as a collective place for living, learning, and wellbeing.",
    sections: [
      {
        type: 'image',
        src: '/images/projects/genospa/cover.webp',
        alt: 'GenoSpa terraced communal atrium between student residences',
        size: 'full',
      },
      {
        type: 'text',
        heading: 'Living With the Slope',
        body: "GenoSpa is a student residence designed for a steep site in Genoa's university district. Instead of flattening the hillside, the building follows its section and turns the change in elevation into an inhabited route. Student rooms frame a continuous sequence of stairs, landings, planted terraces, and shared spaces.\n\nThe project combines private rooms with communal kitchens, dining and study areas, lounges, laundry facilities, and a spa. Together, these programs create a gradient from individual retreat to collective life.",
      },
      {
        type: 'image-left-text-right',
        heading: 'An Inhabited Route',
        body: 'The first site study organizes a chain of volumes and outdoor rooms between the upper garden and the lower forecourt. The main stair is more than circulation: it expands into places to sit, read, meet, and look across the city.',
        image: {
          src: '/images/projects/genospa/site-concept.webp',
          alt: 'Early GenoSpa site concept drawn over an aerial map of Genoa',
          caption: 'Early site strategy connecting the upper park to the lower university forecourt.',
        },
      },
      {
        type: 'image',
        src: '/images/projects/genospa/site-plan.webp',
        alt: 'GenoSpa site plan',
        size: 'full',
        caption: 'Site plan showing the linear residence embedded between the hillside and the university complex.',
      },
      {
        type: 'image',
        src: '/images/projects/genospa/long-section.webp',
        alt: 'Longitudinal section of GenoSpa stepping down the hillside',
        size: 'full',
        caption: 'Longitudinal section: residential and communal levels descend with the natural topography.',
      },
      {
        type: 'quote',
        body: 'The slope becomes a shared interior street, linking private rooms with collective spaces from the garden to the city.',
        attribution: 'GenoSpa design principle',
      },
      {
        type: 'image-left-text-right',
        heading: 'Sectional Community',
        body: 'The stepped section distributes student rooms along compact residential tiers while widening selected landings into dining, study, and lounge spaces. Roof terraces continue the landscape above the building, and every level remains visually connected to daylight and vegetation.',
        image: {
          src: '/images/projects/genospa/section-axonometric.webp',
          alt: 'Section axonometric of the stepped GenoSpa residence',
          caption: 'Section axonometric showing the continuous stair, shared terraces, and spa at the base.',
        },
      },
      {
        type: 'text-left-image-right',
        heading: 'Wellness at the Base',
        body: 'At the lower arrival level, the spa forms a civic and social anchor for the residence. The pool terrace opens toward the surrounding trees and connects directly to the entrance and parking level, establishing a calm threshold between the university campus and the student community above.',
        image: {
          src: '/images/projects/genospa/spa-render.webp',
          alt: 'Exterior view of the GenoSpa pool terrace',
          caption: 'Spa terrace embedded at the lower edge of the hillside.',
        },
      },
      {
        type: 'image-left-text-right',
        heading: 'Private Rooms, Shared Life',
        body: 'Compact student rooms provide a quiet, daylit retreat overlooking the landscape. Their restrained interiors place the emphasis on the larger shared sequence outside: the stair atrium, kitchens, study rooms, terraces, and gardens.',
        image: {
          src: '/images/projects/genospa/student-room.webp',
          alt: 'Daylit student room interior in GenoSpa',
          caption: 'A compact student room with built-in storage and a study window facing the landscape.',
        },
      },
      {
        type: 'image',
        src: '/images/projects/genospa/building-section.webp',
        alt: 'Detailed building section through GenoSpa student rooms and communal spaces',
        size: 'medium',
        caption: 'Detailed section through lounge, student room, shared kitchen, corridor, and terrace levels.',
      },
      {
        type: 'image',
        src: '/images/projects/genospa/wall-detail.webp',
        alt: 'GenoSpa parapet and brick facade construction detail',
        size: 'small',
        caption: 'Parapet, waterproofing, insulation, and facing-brick facade detail.',
      },
    ],
  },
  {
    id: 7,
    slug: 'data-center-frontage',
    title: 'Urban Data Center Frontages',
    year: '2026',
    program: "Master's Thesis / Urban Design Research",
    category: 'Research',
    location: 'Seoul, Korea',
    thumbnail: '/images/projects/data-center-frontage/concl_current.webp',
    recognition: [
      "Master's thesis, Seoul National University — approved December 2026",
      'Outstanding Paper Award for the preliminary findings — Urban Design Institute of Korea, 2026 Fall Conference',
    ],
    description:
      'How do data centers meet the street? A study of 20 stand-alone data centers in Seoul that compares their ground-floor frontages with the neighboring parcels on the same street, using eye-level walking video, semantic segmentation and a vision-language model.',
    sections: [
      // 1. Hero — the frontage today
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/concl_current.webp',
        alt: 'Isometric schematic of a data center whose ground-floor frontage faces the sidewalk without visible use or entrances',
        size: 'full',
      },

      // 2. Background
      {
        type: 'text',
        heading: 'Background',
        body: 'With the rapid growth of cloud computing and artificial intelligence, data centers in South Korea rose from 52 in 2000 to 165 in 2024, with 60% concentrated in the Seoul Metropolitan Area. In Seoul they increasingly sit along semi-industrial, commercial and residential streets, where security-driven edges directly meet everyday sidewalks.\n\nYet regulatory debate and prior studies have focused on siting, power supply, architecture, site exteriors and community conflict, leaving the street-facing frontage largely unexamined.',
      },

      // 3. Growth & zoning
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/domestic_growth_en.webp',
        alt: 'Growth of data centers in Korea and their regional distribution',
        size: 'medium',
        caption: 'Data centers in Korea grew from 52 in 2000 to 165 in 2024; 60% of them are in the Seoul Metropolitan Area.',
      },
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/zoning_en.webp',
        alt: 'Zoning districts of stand-alone and planned data centers in Seoul',
        size: 'small',
        caption: 'Zoning of the 20 stand-alone data centers and the 8 planned or under construction.',
      },

      // 4. Seoul map
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/seoul_map_thesis_en.webp',
        alt: 'Map of data centers and substations across the 25 districts of Seoul',
        size: 'full',
        caption: 'Data centers and substations in Seoul — the 20 stand-alone data centers analyzed (red), 25 operating inside buildings with other uses, 3 on shared parcels, 8 planned or under construction, and 96 substations.',
      },

      // 5. Same street, different edge
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/nonhyeon_photos_en.webp',
        alt: 'Street photographs of a data center and its neighbors in Nonhyeon-dong',
        size: 'medium',
        caption: 'Same street, different edge (Nonhyeon-dong). On the south side, the data center’s retaining wall doubles as a fence and leaves no sidewalk, while the apartments across the street keep a low see-through fence and a continuous sidewalk. On Eonju-ro, bikes and motorbikes crowd the sidewalk along the data center’s fence; the neighboring apartments keep a clear planting strip.',
      },

      // 6. Framework
      {
        type: 'text',
        heading: 'The Frontage',
        body: 'The study defines the data center frontage as the zone that runs from the ground floor through setbacks and boundary elements to the edge of the sidewalk, and reads it along three dimensions: visual permeability — what the street can see through glass, planting, walls and fences; pedestrian access — whether a pedestrian entrance is visible; and street continuity — whether ground-floor use spaces and shop signs carry the life of the street across the parcel.',
      },

      {
        type: 'image',
        src: '/images/projects/data-center-frontage/frontage_definition_en.webp',
        alt: 'Isometric diagram of a data center frontage between the parcel-side edge and the street-side pedestrian space',
        size: 'medium',
        caption: 'The frontage, from the parcel-side edge to the street-side pedestrian space — read through (1) the wall-height band for visual permeability, (2) the vehicle gate for pedestrian access and (3) the sidewalk for street continuity.',
      },

      // 7. Cases
      {
        type: 'text',
        heading: 'Twenty Cases',
        body: "Twenty stand-alone data centers in Seoul — 54 frontages — were selected from a citywide inventory. For each, the siting, parcel, frontage and surrounding-scale conditions were documented, and the main pedestrian frontage was compared with the adjacent parcels on the same side of the street, or with the continuing street segment where no adjacent parcel existed.",
      },

      {
        type: 'image',
        src: '/images/projects/data-center-frontage/comparison_design_en.webp',
        alt: 'Plan diagram of a data center parcel, its same-side adjacent stretches and the opposite side of the street',
        size: 'small',
        caption: 'Comparison design — each data center stretch (red) against the frontages of the parcels directly beside it on the same side of the street (green); the opposite side (blue) was recorded separately to check the street section.',
      },

      // 8. Scale & street conditions
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/building_scale_en.webp',
        alt: 'Building scale of each data center compared with its surroundings',
        size: 'medium',
        caption: 'Building scale — data centers average 6,162 m² parcels, 3,140 m² footprints and 57.7 m in height; the surrounding medians average 620 m², 427 m² and 30.6 m.',
      },
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/street_conditions_en.webp',
        alt: 'Street frontage conditions of each data center compared with its surroundings',
        size: 'medium',
        caption: 'Street frontage — 90.2 m of frontage, a 66.8 m facade and a 12.0 m setback on average, against 48.6 m, 38.2 m and 7.2 m on the same street.',
      },

      // 9. Method
      {
        type: 'text',
        heading: 'Measuring the Street',
        body: 'Twenty-five eye-level walking videos were recorded along the main pedestrian frontages and sampled every 5 m, with people and vehicles masked: 903 scenes in all — 393 in front of data centers, 374 in front of adjacent parcels and 136 on continuing street segments. Semantic segmentation (Mask2Former) measured the shares of planting, walls and fences in the parcel-side ground-floor band; object detection (SAM 3) located 21 kinds of elements, from entrances and signs to boundaries and equipment; and a vision-language model, checking each frame against both, judged whether a pedestrian entrance, ground-floor use, shop signs and transparent glass were visible.',
      },

      // 10. Measurement process
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/measurement_process_en.webp',
        alt: 'Diagram of the walking-video segmentation, detection and judgment process',
        size: 'medium',
        caption: 'From walking video to comparison — scenes every 5 m, segmentation, object detection, scene judgment by a vision-language model, and comparison along the main pedestrian frontage.',
      },

      // 11. Validation
      {
        type: 'text',
        heading: 'Validation',
        body: "The model's judgments were checked on 150 held-out scenes (75 data center, 75 comparison). Agreement was 80–95% with the researcher's blind judgments, 86–89% with the majority of three external raters, and 91–98% between the model and its own repeat run. Across every rater and re-run, the direction of the difference — data center stretches lower than comparison stretches — never reversed.",
      },

      // 12. Findings
      {
        type: 'text',
        heading: 'Findings',
        body: 'Data center frontages diverged most in pedestrian access and street continuity. Averaged over the 20 cases, a pedestrian entrance was visible in 17% of data center scenes against 32% on the comparison stretches, ground-floor use in 4% against 26% and shop signs in 7% against 32% — each lower at 16 of the 20 data centers. Transparent glass was scarcer too (9% against 27%). Walls and fences, by contrast, were on par (11% against 10%), and planting was higher (48% against 37%).\n\nPooling all 903 scenes gives the same picture against both kinds of comparison: visible ground-floor use in 4% of data center scenes, against 31% for adjacent parcels and 28% for the continuing street. The gap held across open-space, land-use and parcel-size groups and was widest on commercial and residential streets.',
      },

      // 13. Case-level charts
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/case_glass_planting_walls_en.webp',
        alt: 'Case-level shares of transparent glass, planting and walls',
        size: 'full',
        caption: 'Visual permeability, case by case — transparent glass was lower at 15 of the 20 data centers, planting higher at 13, and walls and fences split evenly.',
      },
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/case_use_entrance_en.webp',
        alt: 'Case-level shares of pedestrian entrances, visible ground-floor use and shop signs',
        size: 'full',
        caption: 'Pedestrian access and street continuity, case by case — entrances, visible ground-floor use and shop signs were each lower at 16 of the 20 data centers.',
      },

      // 14. Glass & use, parcel size
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/glass_use_en.webp',
        alt: 'Visibility of ground-floor use in scenes where glass was visible',
        size: 'small',
        caption: 'Where glass was visible, indoor use could be seen behind it in 12% of data center scenes, against 58% on the comparison stretches.',
      },
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/parcel_size_en.webp',
        alt: 'Scene shares by parcel size',
        size: 'small',
        caption: 'Adjacent parcels of 3,000 m² or more still showed entrances, ground-floor use and shop signs far more often than the data centers — parcel size alone does not explain the gap.',
      },

      // 15. Interpretation
      {
        type: 'text',
        heading: 'How the Frontage Forms',
        body: "Interviews with five practitioners in design, construction management and construction showed that the frontage accumulates through permits, design and construction: tenant security specifications are often added through construction-stage design changes on top of permit-stage layout and access conditions, while ground-floor retail faces structural load, electrical routing, lifting and profitability constraints.\n\nDistrict and industrial complex plans varied in linking floor area ratio incentives to open space, public support facilities or active ground-floor uses, and in prescribing transparency and fencing. The abundant planting came from statutory landscaping and public open space typical of large parcels, combined with residual setbacks and vehicle mitigation — filling front setbacks with landscaping where comparable neighbors left plazas.",
      },

      // 16. Survey
      {
        type: 'text',
        heading: 'What Pedestrians Said',
        body: 'A web photo survey across four neighborhoods — Gasan, Sangam, Mokdong and Seocho — scored data center photos slightly higher overall, driven largely by older semi-industrial Gasan. Respondents credited wide sidewalks and greenery but faulted the lack of shops and cafés: comfortable passages without destinations.',
      },
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/survey_reasons_en.webp',
        alt: 'Reasons chosen for willingness to walk, by photo type',
        size: 'medium',
        caption: 'Reasons given for wanting, or not wanting, to walk there — for data center photos, trees and walking space led the positives, and the lack of shops and cafés the negatives.',
      },

      // 17. Conclusion quote
      {
        type: 'quote',
        body: 'The street-level problem lies less in high walls than in ground floors devoid of visible human use and access, formed where guidelines written for other uses meet data center constraints.',
        attribution: 'Conclusion',
      },

      // 18. Open and closed frontages
      {
        type: 'image',
        src: '/images/projects/data-center-frontage/open_closed_frontages_en.webp',
        alt: 'Photographs comparing open and closed data center frontages',
        size: 'full',
        caption: 'Open and closed frontages among the 20 cases.',
      },

      // 19. Proposal
      {
        type: 'text',
        heading: 'Adjusting the Frontage',
        body: 'Cases that paired ground-floor layout and open space at the planning stage, or oriented entrances toward the sidewalk, show that open frontages are achievable. The study therefore proposes that ground-floor use, entrances and open space be set together at the point when data center use is permitted, while fence materials, transparency and vehicle-mitigation forms are adjusted within the same security grade during design and construction.',
      },

      // 20. Current vs adjusted (pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/concl_current.webp',
          alt: 'Schematic of the current frontage',
          caption: 'Today — averaged over the 20 cases, a ground floor that shows neither use nor entrance (visible use 4% against 26% on the comparison stretches, pedestrian entrances 17% against 32%), with more planting (48% against 37%).',
        },
        right: {
          src: '/images/projects/data-center-frontage/concl_adjusted.webp',
          alt: 'Schematic of the adjusted frontage',
          caption: 'Adjusted — server halls and security zones stay; a use space on part of the ground floor, a pedestrian entrance facing the sidewalk, and paths and seating between the planting.',
        },
      },

      // 21. District scenarios
      {
        type: 'text',
        heading: 'District Scenarios',
        body: 'Adjustment directions were drawn for each type of street, adapting planning instruments that already work in another district.',
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/scenario_gasan_current.webp',
          alt: 'Gasan — current frontage',
          caption: 'Gasan, today — a ground floor set back behind wide landscaping (visible use 3% vs 14%).',
        },
        right: {
          src: '/images/projects/data-center-frontage/scenario_gasan_adjusted.webp',
          alt: 'Gasan — adjusted frontage',
          caption: 'Adjusted — public support facilities on the ground floor facing the open space, and a resting area that combines trees and seating.',
        },
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/scenario_sangam_current.webp',
          alt: 'Sangam — current frontage',
          caption: 'Sangam, today — staff-only spaces behind a glass facade and a strip of planters (shop signs 0% vs 38%).',
        },
        right: {
          src: '/images/projects/data-center-frontage/scenario_sangam_adjusted.webp',
          alt: 'Sangam — adjusted frontage',
          caption: 'Adjusted — lobby, rest and exhibition spaces behind the glass, and an entrance path between the planters.',
        },
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/scenario_mokdong_current.webp',
          alt: 'Mokdong — current frontage',
          caption: 'Mokdong, today — side and rear facades facing the in-block pedestrian axis (pedestrian entrances 0% vs 58–90%).',
        },
        right: {
          src: '/images/projects/data-center-frontage/scenario_mokdong_adjusted.webp',
          alt: 'Mokdong — adjusted frontage',
          caption: 'Adjusted — a ground floor set back as an arcade, with active uses and entrances on the pedestrian axis.',
        },
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/scenario_nonhyeon_seocho_current.webp',
          alt: 'Nonhyeon and Seocho — current frontage',
          caption: 'Nonhyeon and Seocho, today — continuous walls, retaining walls and screening planting along the sidewalk (walls and fences 31% vs 13%).',
        },
        right: {
          src: '/images/projects/data-center-frontage/scenario_nonhyeon_seocho_adjusted.webp',
          alt: 'Nonhyeon and Seocho — adjusted frontage',
          caption: 'Adjusted — a set-back wall, a wider sidewalk and a low boundary, with an entrance path to the lobby.',
        },
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/scenario_shopping_street_current.webp',
          alt: 'Shopping streets — current frontage',
          caption: 'Hwagok, Yongsan and Sangil, today — a ground floor that breaks the row of shops behind a forecourt (visible use 0–15% vs 54–79%).',
        },
        right: {
          src: '/images/projects/data-center-frontage/scenario_shopping_street_adjusted.webp',
          alt: 'Shopping streets — adjusted frontage',
          caption: 'Adjusted — separate ground-floor shops on the street side, and open space leading to the main entrance.',
        },
      },

      // 22. AI-edited scenes
      {
        type: 'text',
        heading: 'On Site',
        body: 'Four photographed scenes were edited with a generative AI model to show the adjustment directions in their real context. They are concept images, not designs: camera, trees, road and upper floors were kept as photographed.',
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/ai_gasan_original.webp',
          alt: 'DC-05, Gasan — photographed scene',
          caption: 'DC-05, Gasan — photographed.',
        },
        right: {
          src: '/images/projects/data-center-frontage/ai_gasan_edited.webp',
          alt: 'DC-05, Gasan — AI-edited concept',
          caption: 'AI-edited concept — part of the fenced lawn becomes a resting area with planter benches, and a glass lounge with a door faces the sidewalk.',
        },
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/ai_sangam_original.webp',
          alt: 'DC-12, Sangam — photographed scene',
          caption: 'DC-12, Sangam — photographed.',
        },
        right: {
          src: '/images/projects/data-center-frontage/ai_sangam_edited.webp',
          alt: 'DC-12, Sangam — AI-edited concept',
          caption: 'AI-edited concept — the dark ground-floor glass becomes clear, revealing a lounge and exhibition space, with a door and a path through the planters.',
        },
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/ai_mokdong_original.webp',
          alt: 'DC-09, Mokdong — photographed scene',
          caption: 'DC-09, Mokdong — photographed.',
        },
        right: {
          src: '/images/projects/data-center-frontage/ai_mokdong_edited.webp',
          alt: 'DC-09, Mokdong — AI-edited concept',
          caption: 'AI-edited concept — the ground-floor band becomes an arcade with shopfronts and a café along the pedestrian street.',
        },
      },
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/data-center-frontage/ai_seocho_original.webp',
          alt: 'DC-16, Seocho — photographed scene',
          caption: 'DC-16, Seocho — photographed.',
        },
        right: {
          src: '/images/projects/data-center-frontage/ai_seocho_edited.webp',
          alt: 'DC-16, Seocho — AI-edited concept',
          caption: 'AI-edited concept — the retaining wall steps back to widen the sidewalk, with a low seat wall, planting and a glass lobby entrance.',
        },
      },

      // 23. Contribution & publication
      {
        type: 'text',
        heading: 'Thesis',
        body: "The validated segmentation and vision-language workflow offers a reproducible basis for comparing frontages across other urban infrastructure facilities.\n\nMaster's thesis, Interdisciplinary Program in Urban Design, Seoul National University (February 2027), advised by Prof. Justin Lim Heejoon and approved by the thesis committee in December 2026. Original title: 도심 데이터센터 접면과 주변 가로환경의 공간적 관계 — 서울시 사례를 중심으로. Preliminary findings received an Outstanding Paper Award at the 2026 Fall Conference of the Urban Design Institute of Korea.",
      },
    ],
  },
  {
    id: 15,
    slug: 'hearing-paths',
    title: 'Hearing Paths',
    year: '2026',
    program: 'Summer School / Accessible Navigation',
    category: 'Research',
    location: 'Seoul, Korea',
    team: 'Seungwon Ahn, Sangyun Lee, Hyeonguk Jeon, Vittorio Fiammenghi',
    thumbnail: '/images/projects/hearing-paths/tactile_paving_segmentation.webp',
    description:
      'How do people with acquired visual impairment find their way through a city? A team project from the Open Walks Seoul summer school that reads tactile paving in sidewalk video with SAM 3 and proposes an audio layer that speaks only where the tactile path breaks.',
    sections: [
      // 1. Hero — SAM 3 reading of tactile paving (Full width)
      {
        type: 'image',
        src: '/images/projects/hearing-paths/tactile_paving_segmentation.webp',
        alt: 'Tactile paving on a snow-covered sidewalk, segmented into numbered masks with confidence scores',
        size: 'full',
        caption: 'SAM 3 reading tactile paving in an Open Walks sidewalk frame. Each detection is outlined, numbered and scored.',
      },

      // 2. Problem
      {
        type: 'text',
        heading: 'The Question',
        body: "How do people with acquired, non-congenital visual impairment navigate cities? Hearing Paths was developed in the Open Walks Seoul summer school, run by the MIT Senseable City Lab with the Seoul AI Foundation in July 2026.\n\nTactile paving exists, but it does not always work as a continuous path. It is concentrated around subway stations, crossings and transit nodes, and the guidance often disappears between them: at one station exit it stops, leaving about 10 m without tactile information on the way to the crosswalk. Bikes, scooters, signs and construction block it, and informal parking narrows the sidewalk around it. The problem is not only absence. It is discontinuity.",
      },

      // 3. Four failure patterns (Full width)
      {
        type: 'image',
        src: '/images/projects/hearing-paths/failure_patterns.webp',
        alt: 'Four diagrams of tactile paving failure: concentrated, disconnected, blocked and narrowed',
        size: 'full',
        caption: 'Four ways tactile paving stops working as a path.',
      },

      // 4. Method
      {
        type: 'text',
        heading: 'Method',
        body: 'The method starts from Open Walks street-level sidewalk video. SAM 3 picks out the tactile paving in the frames, and the places where it is missing, interrupted, blocked or unclear become failure points. Each failure point triggers a short audio cue: where no paving is detected, cues come more often; where paving is present but blocked by obstacles such as bollards, the guidance helps users get past.\n\nOpen Walks does not currently detect tactile paving. The team proposed this classification layer as a new use of its video, based on differences in material, colour, texture and paving pattern.',
      },

      // 5. SAM 3 frames (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/hearing-paths/segmentation_guidance_line.webp',
          alt: 'A continuous tactile guidance line along the edge of a bike lane, segmented as a single mask',
          caption: 'A continuous guidance line, read as one mask along the edge of a bike lane.',
        },
        right: {
          src: '/images/projects/hearing-paths/segmentation_bollards.webp',
          alt: 'Tactile blocks in a paved plaza lined with bollards, each block segmented separately',
          caption: 'Tactile blocks among bollards. Where paving exists but obstacles block it, guidance helps users get past.',
        },
      },

      // 6. Proposal
      {
        type: 'text',
        heading: 'Proposal',
        body: 'The Tactile Continuity Score does not rate the whole sidewalk. It asks whether tactile paving works as a continuous guidance system — present, uninterrupted, free of objects, clear at decision points, and connecting stations, crossings and bus stops — and outputs a tactile gap map and a priority repair list.\n\nThe Hearing Path audio layer speaks through a phone or assistive device only when the tactile path becomes missing, blocked or unclear: “Tactile path interrupted. Continue straight for 8 meters.” “Obstacle on the right.” The team demonstrated the idea as Hear-a and Hear-o, pairing audio cues with video frames from three sidewalk locations.\n\nTactile path protection uses the same data to decide where paving should be repaired, extended or protected, and where repeated bike and scooter obstruction calls for no-parking zones or relocated shared-mobility parking.\n\nThe ideal scenario, a Hearable City, combines tactile paving, Open Walks data, audio guidance and city maintenance into one adaptive support system.',
      },

      // 7. Gap map + audio layer (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/hearing-paths/tactile_gap_map.webp',
          alt: 'Concept diagram of a tactile gap map: a guidance line from a station to a crossing with two gaps marked as failure points',
          caption: 'Tactile Continuity Score: a gap map marks where guidance between a station and a crossing fails.',
        },
        right: {
          src: '/images/projects/hearing-paths/audio_layer_plan.webp',
          alt: 'Plan view of a sidewalk where an audio cue is triggered at a gap in the tactile line',
          caption: 'Hearing Path audio layer: when the physical path breaks, the audio path continues.',
        },
      },

      // 8. Hearable City layers (Full width)
      {
        type: 'image',
        src: '/images/projects/hearing-paths/hearable_city_layers.webp',
        alt: 'Four layers of a Hearable City — physical, data, audio and city action — linked by feedback',
        size: 'full',
        caption: 'A Hearable City: physical, data, audio and city-action layers linked by feedback.',
      },

      // 9. Closing
      {
        type: 'quote',
        body: 'The ideal city does not make blind and low-vision pedestrians guess where the path continues. It makes the path hearable.',
        attribution: 'Ideal Scenario: A Hearable City',
      },
    ],
  },
  {
    id: 5,
    slug: 'foreigner-visitation-analysis',
    title: 'Urban Program & Foreigner Visitation Analysis',
    year: '2024',
    program: 'Research / Spatial Analysis',
    category: 'Research',
    location: 'Seoul, Korea',
    thumbnail: '/images/projects/attractiveness-research/slide_8.webp',
    description: 'An empirical study investigating how the spatial distribution of urban programs influences foreign visitor attraction across Seoul districts.',
    sections: [
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_1.webp',
        alt: 'Slide 1',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_2.webp',
        alt: 'Slide 2',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_3.webp',
        alt: 'Slide 3',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_4.webp',
        alt: 'Slide 4',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_5.webp',
        alt: 'Slide 5',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_6.webp',
        alt: 'Slide 6',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_7.webp',
        alt: 'Slide 7',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_8.webp',
        alt: 'Slide 8',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_9.webp',
        alt: 'Slide 9',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_10.webp',
        alt: 'Slide 10',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_11.webp',
        alt: 'Slide 11',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_12.webp',
        alt: 'Slide 12',
        size: 'full',
      },
      {
        type: 'image',
        src: '/images/projects/attractiveness-research/slide_13.webp',
        alt: 'Slide 13',
        size: 'full',
      },
    ],
  },
  {
    id: 6,
    slug: 'cross-connect-ansan',
    title: 'Cross-Connect Ansan',
    year: '2024',
    program: 'Urban Design & Infrastructure / Collective Housing',
    category: 'Architecture',
    location: 'Ansan, Korea',
    thumbnail: '/images/projects/ansan/main_render.webp',
    description:
      'Cross-Connect Ansan proposes the transformation of the undergrounded Ansan Line upper plaza into an urban sanctuary of care, microclimatic housing, and a 4km continuous park loop.',
    sections: [
      // 1. Hero Cover Image (Full width)
      {
        type: 'image',
        src: '/images/projects/ansan/main_render.webp',
        alt: 'Cross-Connect Ansan — main perspective render',
        size: 'full',
      },

      // 2. Introduction
      {
        type: 'text',
        heading: 'Infrastructure Reconstruction: From Disconnection to Connection',
        body: 'The newly introduced Shinansan Line could act as a vital artery connecting the city, but it could also become a massive barrier causing physical separation at the Ansan Culture Plaza. The upper plaza space created by the undergrounding project represents a major opportunity and question for Ansan. Rather than focusing on what to showcase, this project focuses on "how we will live." Cross-Connect Ansan provides a protected urban section where citizens can recover their daily lives in a dense, high-stress metropolitan system.',
      },

      // 3. Panel 1: Masterplan
      {
        type: 'image',
        src: '/images/projects/ansan/panel_1_masterplan.webp',
        alt: 'Site masterplan and design concept',
        size: 'full',
        caption: 'Masterplan showing the upper plaza design and housing mass layouts.',
      },

      // 4. Design Principles 1-3
      {
        type: 'text',
        heading: 'Design Principles for Everyday Recovery',
        body: '1. An Urban Refuge Shaped by Daily Routines\n\nThe plaza is not a vacant civic space for events or exhibitions. We designed it as an "urban refuge" that sustains itself through the daily routines of its residents. Through a complementary structure where residential life flows into the plaza and plaza activities support residency, we aim for a living public space.\n\n2. A Climate-Protected Structure of Movement, Habitation, and Care\n\nThe cross-shaped site is a node where urban flows converge. The proposal designates this intersection as a core point where transit, habitation, and care meet, forming a climate-controlled "protective spatial structure" that reshapes spatial tensions into safe, layered civic spaces.\n\n3. Microclimate Regulation via 8-12 Story Housing Mass\n\nThe 8-to-12-story residential masses surrounding the site act as microclimate-regulating devices. These masses block external noise and pollution, creating a stable, temperate microclimate inside the public space. This allows citizens to use the plaza year-round, even during Korea\'s extreme summer heat waves and winter cold snaps.',
      },

      // 5. Panel 2 — left & right columns (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/ansan/panel_2_left.webp',
          alt: 'Transit, habitation, and care diagram',
          caption: 'Spatial connection and programmatic cross-sections.',
        },
        right: {
          src: '/images/projects/ansan/panel_2_right.webp',
          alt: 'Design concept diagrams',
          caption: 'Design Concept Diagrams: Central circle landmark and run/walk track circulation (디자인 컨셉 다이어그램: 센트럴 서클 랜드마크 및 순환 동선)',
        },
      },

      // 6. Integrated Health & Symbolic Infrastructure (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Integrated Health & Symbolic Infrastructure',
        body: '4. 4km Roof-Loop Greenery: Integrated Health Infrastructure\n\nA continuous 4-kilometer loop running along the roof of the residential masses integrates walking, running, and cycling into a single spatial system. The uninterrupted loop supports daily physical activity, functioning as a vibrant public sports environment and an elevated park infrastructure.\n\n5. Floating Public Canopy: Symbolic & Environmental Shelter\n\nLocated at the central intersection, the floating public structure serves as a symbolic marker to observe and orient within the city. Beyond an icon, it functions as an environmental canopy protecting public activities below from weather conditions, allowing citizens to gather and experience the new urban landscape freely.',
        image: {
          src: '/images/projects/ansan/panel_3_top.webp',
          alt: 'Urban structure exploded axonometric',
          caption: 'Urban structure (Exploded Axonometric) showing the mixed-use complex and elevated loop.',
        }
      },

      // 7. Panel 3 Bottom Site Analysis Maps (4 images in a row - Full Width Grid)
      {
        type: 'image-row',
        aspect: 'original',
        images: [
          {
            src: '/images/projects/ansan/panel_3_bottom_1.webp',
            alt: 'Land Use Analysis',
            caption: 'Land Use (용도)',
          },
          {
            src: '/images/projects/ansan/panel_3_bottom_2.webp',
            alt: 'Building Heights Analysis',
            caption: 'Building Heights (층수)',
          },
          {
            src: '/images/projects/ansan/panel_3_bottom_3.webp',
            alt: 'Building Age Analysis',
            caption: 'Building Age (년도)',
          },
          {
            src: '/images/projects/ansan/panel_3_bottom_4.webp',
            alt: 'Transit Network Analysis',
            caption: 'Transit Network (철도 현황)',
          },
        ]
      },

      // 9. Manifesto for Life (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'A Manifesto for Sustainable Life',
        body: 'Housing is not the ultimate commercial goal of this development, but the very condition that sustains the Sanctuary. It provides residential stability for youth and newlyweds, forms a community foundation for the elderly, and ensures a safe, protected environment for children.\n\nCross-Connect Ansan redefines the civic plaza. Rather than focusing on flamboyant architectural rhetoric, it centers on how healthily and safely citizens can live their daily lives. Through this infrastructural transformation, Ansan will transcend being a peripheral city, modeling a future city that prioritizes everyday recovery.',
        image: {
          src: '/images/projects/ansan/panel_4_top_left.webp',
          alt: 'Central plaza rendering and canopy view',
          caption: 'Central plaza view featuring the floating environmental canopy.',
        }
      },

      // 10. Panel 4 Top Right Section
      {
        type: 'image',
        src: '/images/projects/ansan/panel_4_top_right.webp',
        alt: 'Elevated walkway detail section',
        size: 'medium',
        caption: 'Detailed structural section of the residential mass and roof loop.',
      },

      // 11. Panel 4 Bottom Renders (Alternating Image & Text Layouts)
      {
        type: 'image-left-text-right',
        heading: 'Interior Courtyard & Microclimate Garden',
        body: 'The interior courtyard is designed to foster intergenerational connection, linking the youth daycare and senior centers with a lush microclimate garden (주거지 - Daycare, 시니어센터).\n\nThis controlled, temperate environment provides a safe, quiet buffer from the surrounding urban streets, allowing residents of all ages to interact daily in a natural landscape.',
        image: {
          src: '/images/projects/ansan/panel_4_bottom_1.webp',
          alt: 'Interior courtyard and microclimate garden render',
          caption: 'Interior Courtyard & Microclimate Garden.',
        }
      },
      {
        type: 'text-left-image-right',
        heading: 'Central Plaza & Environmental Canopy',
        body: 'A vibrant public square situated beneath the floating environmental canopy (상업지 - 안산 컴플렉스, 센트럴 광장).\n\nThis space serves as the cultural and commercial heart of the project, sheltering civic gatherings, markets, and social activities from harsh weather while maintaining a continuous view of Ansan\'s new urban landscape.',
        image: {
          src: '/images/projects/ansan/panel_4_bottom_2.webp',
          alt: 'Public space underneath the environmental canopy render',
          caption: 'Public Space Underneath the Environmental Canopy.',
        }
      },
      {
        type: 'image-left-text-right',
        heading: 'Pedestrian Flow & Entrance Plaza',
        body: 'The pedestrian entrance plaza establishes a fluid connection between the rear residential complexes and the upper park loop (배후 주거단지 및 옥상정원).\n\nDedicated walkways and landscaped ramps prioritize foot traffic, guiding residents smoothly from their homes to the active recreation loops.',
        image: {
          src: '/images/projects/ansan/panel_4_bottom_3.webp',
          alt: 'Pedestrian flow and entrance plaza connection render',
          caption: 'Pedestrian Flow & Entrance Plaza Connection.',
        }
      },
    ],
  },
  {
    id: 8,
    slug: 'garden-of-knowledge',
    title: 'Garden of Knowledge',
    year: '2025',
    program: 'Exhibition Pavilion / Adaptive Reuse',
    category: 'Architecture',
    location: 'Pavia, Italy',
    team: 'Team AWESOMEKINGSEJONG',
    thumbnail: '/images/projects/garden-of-knowledge/cover.webp',
    recognition: [
      'Honorable Mention — Garden of Knowledge, Call for Ideas 2025, Young Architects Competitions',
    ],
    description:
      'A modular, perforated vault system for the Horti of the Almo Collegio Borromeo in Pavia, extending the arches of the historic buildings into transparent exhibition spaces that open onto the park.',
    sections: [
      // 1. Hero render (Full width)
      {
        type: 'image',
        src: '/images/projects/garden-of-knowledge/cover.webp',
        alt: 'Perforated vault pavilion along the lawn of the Horti',
        size: 'full',
      },

      // 2. Concept
      {
        type: 'text',
        heading: 'Concept',
        body: 'Our design draws inspiration from the elegant arch structures of the existing buildings within the Horti area, aiming to create a seamless dialogue between the historic architecture and the surrounding park. The proposed intervention introduces a modular, perforated vault system designed to enhance visual openness while maintaining structural integrity.\n\nThis transparency allows the exhibition spaces to interact with both the built environment and the natural landscape, encouraging a sense of continuity rather than division.',
      },

      // 3. Master plan (Full width)
      {
        type: 'image',
        src: '/images/projects/garden-of-knowledge/masterplan.webp',
        alt: 'Master plan of the college and the Horti',
        size: 'full',
        caption: 'Master plan — the college buildings and the Horti.',
      },

      // 4. Vault system (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'A Reversible Vault',
        body: 'The modular vault system, consisting of easily assembled and disassembled columns and roofs, is engineered for maximum adaptability. It respects the principles of sustainability and reversibility set out in the competition brief and keeps disruption to the historic fabric of the site to a minimum.\n\nJoints connect the columns and carry loads between pillars and roof; bolts fasten the components securely while keeping them easy to take apart.',
        image: {
          src: '/images/projects/garden-of-knowledge/concept_vault.webp',
          alt: 'Exploded axonometric of the roof grid and the cruciform pillar',
          caption: 'Concept — 01 roof grid and 02 pillar, connected by joints and bolts.',
        },
      },

      // 5. Plans (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/garden-of-knowledge/plan_ground.webp',
          alt: 'Ground floor plan',
          caption: 'Ground floor plan (1:200).',
        },
        right: {
          src: '/images/projects/garden-of-knowledge/plan_first.webp',
          alt: 'First floor plan',
          caption: 'First floor plan (1:200).',
        },
      },

      // 6. Section (Full width)
      {
        type: 'image',
        src: '/images/projects/garden-of-knowledge/section.webp',
        alt: 'Section through the college building and the vault pavilion',
        size: 'full',
        caption: 'Section — entrance, reception and hall in the existing building; the exhibition vault opens onto the plaza towards the Horti.',
      },

      // 7. Light and shadow
      {
        type: 'text',
        heading: 'Light and Shadow',
        body: 'The perforated design introduces a play of light and shadow, creating spaces that change throughout the day. Reimagined as inviting, flexible areas, the exhibition spaces can host diverse activities and events.',
      },

      // 8. Views (Row of three)
      {
        type: 'image-row',
        aspect: 'original',
        size: 'full',
        images: [
          {
            src: '/images/projects/garden-of-knowledge/view_garden.webp',
            alt: 'View from the garden under the vault',
            caption: 'From the garden',
          },
          {
            src: '/images/projects/garden-of-knowledge/view_gallery.webp',
            alt: 'Exhibition space under the perforated vault',
            caption: 'Exhibition vault',
          },
          {
            src: '/images/projects/garden-of-knowledge/view_interior.webp',
            alt: 'Interior with vault structure and gallery level',
            caption: 'Interior',
          },
        ],
      },

      // 9. Vision quote
      {
        type: 'quote',
        body: 'A transparent and inclusive platform that celebrates art, nature, and cultural exchange.',
        attribution: 'Garden of Knowledge',
      },

      // 10. Closing + recognition
      {
        type: 'text',
        heading: 'Recognition',
        body: 'Through a careful blend of the historic, the natural and the contemporary, the design aims to embody the spirit of the Horti and redefine its role within the city of Pavia.\n\nHonorable Mention, Garden of Knowledge — Call for Ideas 2025, Young Architects Competitions (YAC). The jury included Kazuyo Sejima (SANAA), Shigeru Ban Architects Europe, Carmody Groarke and Amelia Tavella Architects.',
      },
    ],
  },
  {
    id: 9,
    slug: 'logistics-future-city',
    title: 'Logistics-Based Future City',
    year: '2025',
    program: 'Urban Design / Master Plan',
    category: 'Professional Work',
    location: 'Lviv, Ukraine',
    role: '3D modeling & rendering (D5), GRUNDOT internship',
    thumbnail: '/images/projects/logistics-future-city/aerial.webp',
    description:
      "A new model for Ukraine's reconstruction: a master plan for a logistics-based town in Lviv, where a logistics center anchors housing, agrivoltaic farmland and community facilities for education and job training.",
    sections: [
      // 1. Aerial (Full width)
      {
        type: 'image',
        src: '/images/projects/logistics-future-city/aerial.webp',
        alt: 'Aerial view of the Logistics-Based Future City master plan',
        size: 'full',
      },

      // 2. Overview
      {
        type: 'text',
        heading: 'A New Model for Reconstruction',
        body: "Logistics-Based Future City proposes a new model for Ukraine's reconstruction on a site in Lviv. A large logistics center sits at the heart of the plan, surrounded by low-rise residential blocks with solar roofs, farmland with an agrivoltaic system, and community facilities for education and job training.\n\nThis was professional work during my internship at GRUNDOT, where I built the 3D model and produced the renderings in D5 Render.",
      },

      // 3. Logistics center (Full width)
      {
        type: 'image',
        src: '/images/projects/logistics-future-city/logistics_center.webp',
        alt: 'Logistics center with loading docks under a canopy',
        size: 'full',
        caption: 'Logistics center — loading docks under a long canopy, with solar panels along the road.',
      },

      // 4. Residential (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/logistics-future-city/residential.webp',
          alt: 'Residential courtyard with playground and seating',
          caption: 'Residential courtyard.',
        },
        right: {
          src: '/images/projects/logistics-future-city/residential_winter.webp',
          alt: 'Residential courtyard covered in snow',
          caption: 'The same courtyard in winter.',
        },
      },

      // 5. Agriculture & community (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/logistics-future-city/agriculture.webp',
          alt: 'Farmland with an agrivoltaic system',
          caption: 'Agriculture with an agrivoltaic system.',
        },
        right: {
          src: '/images/projects/logistics-future-city/community.webp',
          alt: 'Community facilities between solar-roofed buildings',
          caption: 'Community facilities for education and job training.',
        },
      },
    ],
  },
  {
    id: 10,
    slug: 'hub-and-network',
    title: 'Hub & Network',
    year: '2022',
    program: 'Urban Design (Urban Regeneration)',
    category: 'Urban Design',
    location: 'Sagang-ri, Hwaseong, Korea',
    thumbnail: '/images/projects/hub-and-network/cover.webp',
    description:
      'Regen Sagang, Regen Songsan — regenerating a declining market town by linking grape farms, agricultural research and the market into one local cycle.',
    sections: [
      // 1. Hero aerial (Full width)
      {
        type: 'image',
        src: '/images/projects/hub-and-network/cover.webp',
        alt: 'Aerial view of Sagang Market with the agricultural lab, Re-gen Village and Sagang Studio',
        size: 'full',
      },

      // 2. Context
      {
        type: 'text',
        heading: 'Regen Sagang, Regen Songsan',
        body: "Once Songsan Green City is built to the north, Sagang Market can no longer compete with the new town in its old role as the town center. Site visits and interviews showed that the merchants' trade network is closely tied to the grape and produce farms around it. Rather than creating a new commercial district, I saw extending this working relationship between producers and merchants as the starting point for regenerating the market.",
      },

      // 3. Hub program (Full width)
      {
        type: 'image',
        src: '/images/projects/hub-and-network/hub_program.webp',
        alt: 'Hub program diagram for housing, commerce, education and transportation',
        size: 'full',
        caption: 'Hub program — programs to improve housing, activate commerce, foster education and improve transportation across the district.',
      },

      // 4. Team research
      {
        type: 'text',
        heading: 'A Network of Hubs',
        body: 'In the fourth-year urban design studio, the research and the overall direction for the district were developed as a team, and each member then designed one part of the network. My part focused on Sagang Market and the agricultural economy around it.\n\nThe interior of the market, apart from the seafood center along the main road, has seen a marked decline. Many vendors and residents hope to revive it around key local products such as grapes and other agricultural specialties that were once important sources of income.',
      },

      // 5. Regeneration process 1–2 (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/hub-and-network/process_1.webp',
          alt: 'Process 1 — demolition of the deteriorated canopy',
          caption: '1 — Demolition of the deteriorated canopy.',
        },
        right: {
          src: '/images/projects/hub-and-network/process_2.webp',
          alt: 'Process 2 — natural light and clear views along the market streets',
          caption: '2 — Natural light and clear visibility improve access.',
        },
        size: 'medium',
      },

      // 6. Regeneration process 3–4 (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/hub-and-network/process_3.webp',
          alt: 'Process 3 — renovation and demolition of deteriorated low-rise buildings',
          caption: '3 — Renovation and demolition of highly deteriorated low-rise buildings.',
        },
        right: {
          src: '/images/projects/hub-and-network/process_4.webp',
          alt: 'Process 4 — consolidated parcels for the new programs',
          caption: '4 — Parcel consolidation secures a new site for Re-gen Village.',
        },
        size: 'medium',
      },

      // 7. Proposal
      {
        type: 'text',
        heading: 'Production, Research, Sales',
        body: 'The Songsan area is a major grape-growing region but lacks a research base. A research facility for crop quality and cultivation sits next to the market, with a residential complex combining housing and growing space for incoming researchers. In the market, vacant lots left by clearing old low-rise buildings, and the rooftops, host flexible modules for experience and rest. The agricultural lab, the residential complex and the market studio link production, research and sales into a cycle within the region.',
      },

      // 8. Master plan (Full width)
      {
        type: 'image',
        src: '/images/projects/hub-and-network/masterplan.webp',
        alt: 'Master plan with S-Agriculture Lab, Re-gen Village and Sagang Studio',
        size: 'full',
        caption: 'Master plan — S-Agriculture Lab, Re-gen Village and Sagang Studio.',
      },

      // 9. S-Agriculture Lab (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'S-Agriculture Lab',
        body: 'A research facility for crop quality and cultivation, set beside the market so that research, growers and merchants work side by side. A botanical garden and glass greenhouses open the research to visitors.',
        image: {
          src: '/images/projects/hub-and-network/lab_siteplan.webp',
          alt: 'S-Agriculture Lab site plan',
          caption: 'S-Agriculture Lab — site plan.',
        },
      },

      // 10. Lab plans (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/hub-and-network/lab_plan_1f.webp',
          alt: 'S-Agriculture Lab first floor plan',
          caption: 'S-Agriculture Lab — 1st floor plan.',
        },
        right: {
          src: '/images/projects/hub-and-network/lab_plan_2f.webp',
          alt: 'S-Agriculture Lab second floor plan',
          caption: 'S-Agriculture Lab — 2nd floor plan.',
        },
      },

      // 11. Lab renders (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/hub-and-network/lab_garden.webp',
          alt: 'Botanical garden inside the agricultural lab',
          caption: 'Botanical garden.',
        },
        right: {
          src: '/images/projects/hub-and-network/lab_greenhouse.webp',
          alt: 'Glass greenhouse with cultivation beds',
          caption: 'Glass greenhouse.',
        },
      },

      // 12. Re-gen Village (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Re-gen Village',
        body: 'A residential model for incoming researchers that allows them to cultivate and harvest local crops themselves, combining housing with growing space.',
        image: {
          src: '/images/projects/hub-and-network/village_siteplan.webp',
          alt: 'Re-gen Village site plan',
          caption: 'Re-gen Village — site plan.',
        },
      },

      // 13. Re-gen Village render (Full width)
      {
        type: 'image',
        src: '/images/projects/hub-and-network/village.webp',
        alt: 'Re-gen Village street with glass greenhouses',
        size: 'full',
        caption: 'Re-gen Village — houses and glass greenhouses along a shared street.',
      },

      // 14. Sagang Studio (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Sagang Studio',
        body: 'By consolidating roof space, Sagang Market gains places for visitors to experience local specialties and rest, with experience studios offering programs in agriculture, leisure and relaxation.',
        image: {
          src: '/images/projects/hub-and-network/studio.webp',
          alt: 'Public steps and studios at Sagang Market',
          caption: 'Sagang Studio — a public stair and experience studios in the market.',
        },
      },

      // 15. Studio modules (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/hub-and-network/studio_modules_1.webp',
          alt: 'Experience studio modules, set one',
          caption: 'Flexible modules for experience and rest (1/2).',
        },
        right: {
          src: '/images/projects/hub-and-network/studio_modules_2.webp',
          alt: 'Experience studio modules, set two',
          caption: 'Flexible modules for experience and rest (2/2).',
        },
      },
    ],
  },
  {
    id: 11,
    slug: 'the-alley',
    title: 'The Alley: Warm and Full of Life',
    year: '2022',
    program: 'Housing / Competition',
    category: 'Architecture',
    location: 'Seongsu-dong, Seoul, Korea',
    thumbnail: '/images/projects/the-alley/exterior_1.webp',
    description:
      "A house that brings the alley's jeong — the warmth between neighbours — and its everyday variety indoors. Entry to the Junglim Student Architecture Competition 2022.",
    sections: [
      // 1. Hero exterior (Full width)
      {
        type: 'image',
        src: '/images/projects/the-alley/exterior_1.webp',
        alt: 'Exterior perspective of the house on Seoul Forest-gil',
        size: 'full',
      },

      // 2. Question
      {
        type: 'text',
        heading: 'What Is Korean Identity?',
        body: 'The Junglim Student Architecture Competition asked what defines Korean architecture, and the project answered with the alley. In the past, alleys were not just pathways but the living rooms of a neighbourhood: neighbours sat on wooden benches to talk, children ran and played, and families shared side dishes. That warmth between neighbours is what Koreans call jeong.\n\nPeople still seek out the alleys of Hongdae, Seochon and Seongsu for their distinct atmospheres and the shops they can wander between. The project began by bringing the jeong and everyday variety of the alley into the house.',
      },

      // 3. Past and present (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Past and Present Alleys',
        body: "In the 1970s, alleys were collective spaces of community, filled with the joys and sorrows of daily life from morning to night. Today's alleys are hubs of diverse content: popular spots change over time, but people keep returning to alleys for unique shops and atmospheres that large commercial centres cannot offer.",
        image: {
          src: '/images/projects/the-alley/past_present.webp',
          alt: 'Axonometric comparison of alleys in the 1970s and the 2020s',
          caption: '1970s and 2020s — from collective spaces of community to hubs of diverse content.',
        },
      },

      // 4. Layering (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Layering',
        body: "Most homes follow the same layering: rooms around the living room, then a service area or yard, then the street. Between these familiar layers the house inserts new ones — A spaces for each family member's hobbies, B spaces where the family meets, and C spaces where neighbours and passers-by can stay.",
        image: {
          src: '/images/projects/the-alley/layering.webp',
          alt: 'Conventional housing layers compared with the new layering',
          caption: 'Conventional layering, and the new layering with A, B and C spaces.',
        },
      },

      // 5. Activities (Full width)
      {
        type: 'image',
        src: '/images/projects/the-alley/programs.webp',
        alt: 'Exploded view of everyday activities brought into the house',
        size: 'full',
        caption: 'Everyday activities gathered from the alley and the home.',
      },

      // 6. Mass process (Row of four)
      {
        type: 'image-row',
        aspect: 'original',
        images: [
          {
            src: '/images/projects/the-alley/mass_1.webp',
            alt: 'Mass process 1 — a new alley',
            caption: 'Alley',
          },
          {
            src: '/images/projects/the-alley/mass_2.webp',
            alt: 'Mass process 2 — A rooms and bedrooms',
            caption: 'A Room & Bedroom',
          },
          {
            src: '/images/projects/the-alley/mass_3.webp',
            alt: 'Mass process 3 — living room',
            caption: 'Living Room',
          },
          {
            src: '/images/projects/the-alley/mass_4.webp',
            alt: 'Mass process 4 — B and C rooms',
            caption: 'B Room & C Room',
          },
        ],
      },

      // 7. Mass design
      {
        type: 'text',
        heading: 'Mass Design',
        body: "1. Alley — a new alley is opened through the existing roads.\n\n2. A room & bedroom — A rooms, dedicated to family members' hobbies, line the alley so that passers-by can see the activities inside.\n\n3. Living room — the living room connects to each bedroom, encouraging interaction among family members.\n\n4. B & C rooms — spaces for family members and local residents to relax and talk, next to the living room and the yard.",
      },

      // 8. Site (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Site',
        body: 'The site is on Seoul Forest-gil in Seongsu-dong, where detached houses and red-brick buildings from the 1970s and 80s remain. A new alley links the two existing alleys, and the C space at its edge invites encounters with neighbours.',
        image: {
          src: '/images/projects/the-alley/site.webp',
          alt: 'Site photographs and map of Seoul Forest-gil, Seongsu-dong',
          caption: 'Seoul Forest-gil, Seongsu-dong.',
        },
      },

      // 9. Site plan (Medium centered)
      {
        type: 'image',
        src: '/images/projects/the-alley/siteplan.webp',
        alt: 'Site plan',
        size: 'medium',
        caption: 'Site plan.',
      },

      // 10. 1F plan (Full width)
      {
        type: 'image',
        src: '/images/projects/the-alley/plan_1f.webp',
        alt: 'First floor plan',
        size: 'full',
        caption: '1st floor plan.',
      },

      // 11. 2F & 3F plans (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/the-alley/plan_2f.webp',
          alt: 'Second floor plan',
          caption: '2nd floor plan.',
        },
        right: {
          src: '/images/projects/the-alley/plan_3f.webp',
          alt: 'Third floor plan',
          caption: '3rd floor plan.',
        },
      },

      // 12. Axonometric (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Seeing Each Other',
        body: 'Slit windows open as many connections as possible, so that residents can see and interact with one another. Rooms follow the layering hierarchy: private rooms sit on the sides and lower levels, while hobby spaces are placed next to the shared areas.',
        image: {
          src: '/images/projects/the-alley/axon.webp',
          alt: 'Exploded axonometric of the house',
          caption: 'Exploded axonometric.',
        },
      },

      // 13. Section A-A' (Full width)
      {
        type: 'image',
        src: '/images/projects/the-alley/section_aa.webp',
        alt: 'Section A-A',
        size: 'full',
        caption: 'Section A–A′.',
      },

      // 14. Sections B-B' & C-C' (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/the-alley/section_bb.webp',
          alt: 'Section B-B',
          caption: 'Section B–B′.',
        },
        right: {
          src: '/images/projects/the-alley/section_cc.webp',
          alt: 'Section C-C',
          caption: 'Section C–C′.',
        },
        size: 'medium',
      },

      // 15. Front elevation (Full width)
      {
        type: 'image',
        src: '/images/projects/the-alley/elev_front.webp',
        alt: 'Front elevation',
        size: 'medium',
        caption: 'Front elevation.',
      },

      // 16. Side elevations (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/the-alley/elev_left.webp',
          alt: 'Left elevation',
          caption: 'Left elevation.',
        },
        right: {
          src: '/images/projects/the-alley/elev_right.webp',
          alt: 'Right elevation',
          caption: 'Right elevation.',
        },
        size: 'medium',
      },

      // 17. Exterior & living room (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/the-alley/exterior_2.webp',
          alt: 'Children playing in the covered space between the alley and the house',
          caption: 'The threshold between the alley and the house.',
        },
        right: {
          src: '/images/projects/the-alley/interior_living.webp',
          alt: 'Living room with a game table',
          caption: 'Living room — a game table for the family.',
        },
      },

      // 18. Interiors (Row of three)
      {
        type: 'image-row',
        aspect: 'original',
        size: 'medium',
        images: [
          {
            src: '/images/projects/the-alley/interior_bedroom.webp',
            alt: 'Private bedroom',
            caption: 'Private bedroom',
          },
          {
            src: '/images/projects/the-alley/interior_greenhouse.webp',
            alt: 'A room used as a greenhouse',
            caption: 'A room — greenhouse',
          },
          {
            src: '/images/projects/the-alley/interior_exercise.webp',
            alt: 'A room used for exercise',
            caption: 'A room — exercise',
          },
        ],
      },
    ],
  },
  {
    id: 12,
    slug: 'motor-city',
    title: 'Motor City',
    year: '2021',
    program: 'Mixed-Use (Exhibition, Office, Commercial, EV Parking)',
    category: 'Architecture',
    location: 'Seongsu-dong, Seoul, Korea',
    thumbnail: '/images/projects/motor-city/section_perspective.webp',
    recognition: [
      'Nominated — Mobility Hub Idea Competition, Seoul Metropolitan Government (2021)',
    ],
    description:
      "A mobility hub in Seongsu where electric cars, e-scooters and bicycles meet residents' daily life — crossing ramps thread exhibition, rest and community spaces around charging and repair.",
    sections: [
      // 1. Hero section perspective (Full width)
      {
        type: 'image',
        src: '/images/projects/motor-city/section_perspective.webp',
        alt: 'Section perspective of Motor City with ramps, atrium and EV parking',
        size: 'full',
      },

      // 2. Introduction
      {
        type: 'text',
        heading: 'Mobility Hub in Seongsu',
        body: "As electric cars, e-scooters and bicycles multiply, the spaces needed to charge, repair and store them are changing. I focused on the time spent waiting to charge and on the points where different modes meet. Building on Seongsu's history of car repair and manufacturing, I designed a facility that hosts new mobility together with residents' daily life.",
      },

      // 3. Site condition (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Seongsu, Future Mobility Mecca',
        body: 'Seongsu-dong began as a municipal car maintenance area and later became home to the headquarters of major car companies such as Hyundai, Kia and BMW. The area now hosts flagship stores and service centers for brands like Kia EV6, Jeep, Ferrari and Nissan, along with numerous repair shops and accessory stores.\n\nBuilding on this automotive heritage, the site is envisioned as a central hub for future mobility, supporting electric vehicles, scooters and bicycles. Visitors not only charge their vehicles but also enjoy exhibitions, places to rest and community spaces while they wait.',
        image: {
          src: '/images/projects/motor-city/site_condition.webp',
          alt: 'Map of automotive facilities around the site in Seongsu-dong',
          caption: 'Site condition — automotive facilities around the site.',
        },
      },

      // 4. Mass design unit (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Mass Design Unit',
        body: 'With 45-degree diagonal parking and one-way roads, the road narrows from 6,000 mm to 3,500 mm, freeing 2,500 mm on the parking floor for program space. EV roads with charging run below, mobility roads for bicycles and scooters run above, and program buildings line the route — a unit that needs a slope to go down.',
        image: {
          src: '/images/projects/motor-city/mass_design_unit.webp',
          alt: 'Mass design unit with EV road, mobility road and program buildings',
          caption: 'Mass design unit — people road, mobility road, EV road and program buildings.',
        },
      },

      // 5. Mass process (Row of four)
      {
        type: 'image-row',
        aspect: 'original',
        images: [
          {
            src: '/images/projects/motor-city/mass_process_1.webp',
            alt: 'Mass process 1 — car road',
            caption: 'Car Road',
          },
          {
            src: '/images/projects/motor-city/mass_process_2.webp',
            alt: 'Mass process 2 — bike and scooter road',
            caption: 'Bike & Scooter',
          },
          {
            src: '/images/projects/motor-city/mass_process_3.webp',
            alt: 'Mass process 3 — program mass',
            caption: 'Program Mass',
          },
          {
            src: '/images/projects/motor-city/mass_process_4.webp',
            alt: 'Mass process 4 — structure and handrails',
            caption: 'Structure & Handrails',
          },
        ],
      },

      // 6. Mass process text
      {
        type: 'text',
        heading: 'Mass Process',
        body: '1. Car road — a one-way road 3,500 mm wide, made possible by 45-degree parking.\n\n2. Bike & scooter — e-bikes and scooters weave through the roads up to the rooftop playground, with varied views and programs along the way.\n\n3. Program mass — outside the main EV roads, exhibitions, showrooms and lounges serve people waiting for their vehicles to charge.\n\n4. Structure & handrails — profiles that express the identity of a future mobility hub give the facade its character.',
      },

      // 7. Crossing ramps
      {
        type: 'text',
        heading: 'Crossing Ramps',
        body: "Car and personal-mobility routes are separated, and exhibition, rest and community spaces surround charging and repair. The form follows the slope of the ramps, and the crossing ramps connect each floor's programs. Public terraces between the routes let visitors use indoor and outdoor space while charging — a mobility hub joined with the neighbourhood's cultural and rest spaces.",
      },

      // 8. 1F plan (Full width)
      {
        type: 'image',
        src: '/images/projects/motor-city/plan_1f.webp',
        alt: 'First floor plan',
        size: 'full',
        caption: '1st floor plan — car road, bike & scooter road and the exhibition & showroom atrium.',
      },

      // 9. 3F & roof plans (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/motor-city/plan_3f.webp',
          alt: 'Third floor plan',
          caption: '3rd floor plan.',
        },
        right: {
          src: '/images/projects/motor-city/plan_roof.webp',
          alt: 'Roof plan',
          caption: 'Roof plan.',
        },
        size: 'medium',
      },

      // 10. Interiors (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/motor-city/interior_atrium.webp',
          alt: 'Atrium with showroom and ramps',
          caption: 'Atrium — while EVs charge, visitors spend time among showrooms and exhibitions of new cars and mobility.',
        },
        right: {
          src: '/images/projects/motor-city/interior_playground.webp',
          alt: 'Bike and scooter road leading to the playground and market',
          caption: 'Playground & market — reached by the scooter and bike roads, a meeting place for mobility users that also hosts markets.',
        },
      },

      // 11. Competition
      {
        type: 'text',
        heading: 'Mobility Hub Idea Competition',
        body: 'The concept was developed further for the Mobility Hub Idea Competition held by the Seoul Metropolitan Government, which called for ideas for an integrated transportation facility in Seoul. The entry was nominated in December 2021.',
      },

      // 12. Competition renders (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/motor-city/competition_aerial.webp',
          alt: 'Competition version — the hub beside the railway',
          caption: 'Competition version — the hub beside the railway.',
        },
        right: {
          src: '/images/projects/motor-city/competition_interior.webp',
          alt: 'Competition version — exhibition hall',
          caption: 'Competition version — exhibition hall.',
        },
        size: 'medium',
      },
    ],
  },
  {
    id: 13,
    slug: 'galaxy-express-999',
    title: 'Galaxy Express 999: Negotiopolis',
    year: '2025',
    program: 'Interstellar Habitat + Urban Design',
    category: 'Architecture',
    location: 'Interstellar Space',
    team: 'Team EBS (Endless Beyond the Stars)',
    role: 'Social system & urban composition of habitat modules, agora-based negotiation system, diagrams',
    thumbnail: '/images/projects/galaxy-express-999/cover.webp',
    recognition: [
      'Honourable Mention — Project Hyperion Design Competition, i4is (2025)',
    ],
    description:
      'The city inside a ship for a 250-year voyage — a structure each generation can redefine, negotiated in a central agora and rebuilt through repair modules.',
    sections: [
      // 1. Hero — the city after landing (Full width)
      {
        type: 'image',
        src: '/images/projects/galaxy-express-999/cover.webp',
        alt: 'Aerial view of Negotiopolis after landing, a ring city set in a desert landscape',
        size: 'full',
      },

      // 2. Overview
      {
        type: 'text',
        heading: 'Negotiopolis',
        body: 'Migrating to another star system would take longer than a human lifetime. This project imagines what the city inside a ship must be during a 250-year voyage. Its people are not passengers but generations born, living and dying on board, so the ship must be a city whose society and resources circulate within it.\n\nThose who design it at departure cannot know what the arriving generation will need. Instead of loading a finished city, we built a structure each generation can redefine. In the agora at the center, every generation negotiates its problems, and repair modules turn the results into space, enabled by a closed-loop ecosystem, fusion energy and a knowledge archive. What lands after 250 years is a city that has rewritten itself.',
      },

      // 3. Spacecraft concept (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Negotiation & Repair',
        body: 'Two concepts frame the project. The systematic concept is negotiation in the agora, where future challenges are negotiated. The spacecraft concept is modular & repair: the outcomes of those negotiations are applied through the repair module.',
        image: {
          src: '/images/projects/galaxy-express-999/concept_modular_repair.webp',
          alt: 'Exploded diagram of the spacecraft with habitat and recovery modules',
          caption: 'Spacecraft concept — modular & repair, with habitat and recovery modules.',
        },
      },

      // 4. Agenda
      {
        type: 'text',
        heading: 'Layered City',
        body: 'The agenda is a layered city: an urban concept that maximizes space efficiency by integrating multiple ground levels. Vertical and horizontal layering enhances green spaces, walkability and connectivity, creating a sustainable and dynamic urban environment that fosters interaction between nature and people.\n\nIn the past, green space lay on the ground level among low-rise buildings, with few opportunities to interact with it within the living area. The current elevated green city expands green space onto the roofs of high-rise buildings. The layered city maximizes green space by using layered ground levels with various types of buildings, giving a visual experience of diverse greenery across the levels.',
      },

      // 5. Past, current, future (Row of three)
      {
        type: 'image-row',
        aspect: 'original',
        images: [
          {
            src: '/images/projects/galaxy-express-999/agenda_past.webp',
            alt: 'Past — green space on the ground level among low-rise buildings',
            caption: 'Past',
          },
          {
            src: '/images/projects/galaxy-express-999/agenda_current.webp',
            alt: 'Current — elevated green city with green space on building roofs',
            caption: 'Current — elevated green city',
          },
          {
            src: '/images/projects/galaxy-express-999/agenda_future.webp',
            alt: 'Future — layered city with green space on layered ground levels',
            caption: 'Future — layered city',
          },
        ],
      },

      // 6. Program circulation (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Program Circulation',
        body: 'The urban system is designed with a diverse distribution of programs to ensure sustainable energy circulation and efficient resource use. The programs are placed according to user distribution and functional needs, optimizing accessibility and interaction. This integration fosters a self-sufficient urban environment, enhancing resilience and adaptability for future living.',
        image: {
          src: '/images/projects/galaxy-express-999/program_circulation.webp',
          alt: 'Network diagram of programs around the resident',
          caption: 'Integrated program circulation for sustainable living.',
        },
      },

      // 7. Habitation module (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Habitation Module',
        body: "The Habitation Module is built with a modular assembly system that allows flexible arrangements to meet user needs, so that personalized configurations create diverse atmospheres within the same level. Artificial gravity is generated through the module's rotation, giving residents Earth-like conditions, and the modular structure allows for future expansions and modifications.\n\nLevels are organized by gravitational strength, with movement through vertical elevators and the agora — both a transportation hub and a communal space that helps mitigate the psychological challenges of long-term habitation in space. At the uppermost level, where gravity is lowest, the Floating Green Pot extends greenery into three-dimensional space.",
        image: {
          src: '/images/projects/galaxy-express-999/habitation_section.webp',
          alt: 'Sections of habitation modules 1 and 2 with program levels',
          caption: 'Section — habitation modules 1 and 2, 750 people each.',
        },
      },

      // 8. Construction process (Row of three)
      {
        type: 'image-row',
        aspect: 'original',
        images: [
          {
            src: '/images/projects/galaxy-express-999/process_1.webp',
            alt: 'Construction process 1 — urban layers on two-dimensional space',
            caption: 'Urban layer on 2D space',
          },
          {
            src: '/images/projects/galaxy-express-999/process_2.webp',
            alt: 'Construction process 2 — layers flowing into an aerospace form, from 1G to 0G',
            caption: 'Flow with aerospace form',
          },
          {
            src: '/images/projects/galaxy-express-999/process_3.webp',
            alt: 'Construction process 3 — radial structure for stability',
            caption: 'Structure for stability',
          },
        ],
      },

      // 9. Levels (Full width)
      {
        type: 'image',
        src: '/images/projects/galaxy-express-999/levels.webp',
        alt: 'Chart of module levels from 1.0 to 3G2',
        size: 'full',
        caption: 'Levels from 1.0 (1G) to 3G2 (0G) — the artificial river and mobility road, 25 m and 35 m agora modules, green, massing, forest and farm modules, and floating green pots.',
      },

      // 10. Main render (Full width)
      {
        type: 'image',
        src: '/images/projects/galaxy-express-999/main_render.webp',
        alt: 'Interior of the habitation module seen from the 1.0 level',
        size: 'full',
        caption: 'View from the 1.0 level of the habitation module.',
      },

      // 11. Zoning
      {
        type: 'text',
        heading: 'Demand-Driven Urban Zoning',
        body: 'The zoning strategy responds dynamically to human needs, shaping the scale and location of each program according to collective demand. The zones are connected through future-oriented mobility and organic circulation, forming an adaptable and interactive urban system.',
      },

      // 12. Zoning diagram (Full width)
      {
        type: 'image',
        src: '/images/projects/galaxy-express-999/zoning.webp',
        alt: 'Axonometric diagram of program zones connected by circulation',
        size: 'full',
        caption: 'Urban zoning system — residential, commercial, culture, office, education, industry, green/farm and community (agora) zones.',
      },

      // 13. Green space
      {
        type: 'text',
        heading: 'Green Space',
        body: 'The modular green space system lets users customize their environment according to individual needs and preferences. Flexible configurations create diverse atmospheres within the same space, while artificial gravity and modular adaptability ensure comfort, sustainability and long-term usability — an ever-evolving urban ecosystem where nature and architecture coexist.',
      },

      // 14. Green space renders (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/galaxy-express-999/green_space.webp',
          alt: 'Planted modules and a red stair around a water channel',
          caption: 'Customized green space for personalized living.',
        },
        right: {
          src: '/images/projects/galaxy-express-999/green_levels.webp',
          alt: 'Cutaway of the ring with labelled levels',
          caption: 'Levels from 1.0 (residential + commercial) to 3G2 (floating green).',
        },
      },

      // 15. Agora
      {
        type: 'text',
        heading: 'Agora',
        body: "Over a 250-year voyage, the city's problems and needs change with every generation. So that the rules set at departure do not decide all later life, an agora at the center lets communities discuss and agree; residents propose problems and changes, and agreements are realized by adjusting programs and replacing modules.\n\nThe agora has no fixed use; its role shifts with its neighbors — community and learning between housing and education, exhibitions and collaboration between industry and research. Co-working, exhibition and learning spaces connect floor by floor around the central negotiation table, and outdoor stairs and decks gather residents from many levels.",
      },

      // 16. Agora axonometric & render (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/galaxy-express-999/agora_axon.webp',
          alt: 'Exploded axonometric of the agora',
          caption: 'Exploded axonometric — co-working space, exhibition, learning space, external stair, negotiation table and meeting place.',
        },
        right: {
          src: '/images/projects/galaxy-express-999/agora_render.webp',
          alt: 'The agora with planted decks and red outdoor stairs',
          caption: 'Decks and outdoor stairs gather residents from many levels.',
        },
      },

      // 17. Quote
      {
        type: 'quote',
        body: "Each generation's needs are debated in the agora, and its agreements reshape programs and modules into the city's next form.",
        attribution: 'Galaxy Express 999 — Negotiopolis',
      },

      // 18. Recognition
      {
        type: 'text',
        heading: 'Recognition',
        body: 'Honourable Mention, Project Hyperion Design Competition — Initiative for Interstellar Studies (i4is), July 2025.\n\nTeam EBS came together to design a spacecraft for interstellar travel: two architectural designers, a social scientist and two engineers. My part covered the social system and urban composition of the habitat modules, the agora-based negotiation system and the diagrams.',
      },
    ],
  },
  {
    id: 14,
    slug: 'crack-link',
    title: 'Crack Link: From Public Area to Public Volume',
    year: '2026',
    program: 'Office + Retail + Public Space',
    category: 'Architecture',
    location: 'Seongsu-dong 2-ga, Seoul, Korea',
    thumbnail: '/images/projects/crack-link/cover.webp',
    description:
      'A corporate block in Seongsu that starts from public space people can keep using even as tenants change — the ground path and upper gardens come first, and Galapagos explores where the Cracks go.',
    sections: [
      // 1. Hero render (Full width)
      {
        type: 'image',
        src: '/images/projects/crack-link/cover.webp',
        alt: 'Louvered office building with garden terraces above a tree-lined public plaza',
        size: 'full',
      },

      // 2. Overview
      {
        type: 'text',
        heading: 'From Public Area to Public Volume',
        body: 'In Seongsu, a growing number of brands that arrived as pop-ups are building headquarters and staying for the long term. Each building reflects its brand, yet the same pattern repeats — retail below, offices above — and public open space that only meets a required area ends up as leftover space around the building. This project starts from public space that people can keep using even as tenants change.\n\nThe ground-level path and the upper gardens were connected first, with corporate programs placed between them. A 50-year Frame and Crack are distinguished from Infill replaced every 5–10 years. Galapagos explored the placement of the Cracks, while the criteria and the final scheme were decided by the designer. Against a permitted FAR of 400%, corporate space is planned at 209%, leaving room for gardens and voids to continue through every floor.',
      },

      // 3. Corporate occupation
      {
        type: 'text',
        heading: 'Corporate Occupation in Seongsu',
        body: 'In Seongsu, more companies are buying buildings and land to build their own headquarters. Krafton bought the former E-mart site for ₩1.22 trillion for a headquarters due in 2028, Musinsa is planning a 12-story E4 after E1 and E2, and Sindoh added a ₩220.2 billion lot, won at auction in 2025, to its Seongsu block. The large offices on the map were completed after 2020 or are due by 2028, mostly with retail below and offices above. As companies stay longer, the streets and public spaces around them must change too.',
      },

      // 4. Occupation map (Full width)
      {
        type: 'image',
        src: '/images/projects/crack-link/occupation_map.webp',
        alt: 'Axonometric map of Seongsu with corporate headquarters highlighted',
        size: 'full',
        caption: 'Corporate occupation in Seongsu — Sindoh (site), fashion brands and offices.',
      },

      // 5. Unlinked cracks (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Unlinked Cracks',
        body: 'The 2.6㎢ around Seongsu was classified on the same basis, with open space and greenery drawn as circles by location and area. Together they cover 20.7% of the area (paving and vacant lots 12.4%, greenery 8.3%). The 18 spaces over 5,000㎡ make up about a third of that area, while 79% of the 1,387 spaces are under 300㎡. Given this scattered pattern, the site’s Crack is planned as a pedestrian link to the surrounding open spaces.',
        image: {
          src: '/images/projects/crack-link/open_space_dots.webp',
          alt: 'Dot map of open space and greenery around Seongsu on satellite imagery',
          caption: 'Open space (parking, vacant lots, yards) and greenery, drawn as circles by area.',
        },
      },

      // 6. Open space segmentation (Image Left, Text Right)
      {
        type: 'image-left-text-right',
        heading: 'Open Space Segmentation',
        body: 'Satellite imagery of the site area was classified pixel by pixel into buildings, roads, greenery and open space. Open space, including parking and vacant lots, covers about 10% of the image and greenery about 9%. Comparing their locations and possible links set the layout of the public path (Crack) secured within the site.',
        image: {
          src: '/images/projects/crack-link/segmentation.webp',
          alt: 'Segmentation of the site surroundings into roads, greenery and open space',
          caption: 'Segmentation — roads, green and open space. Satellite imagery © Google.',
        },
      },

      // 7. Zoning optimization
      {
        type: 'text',
        heading: 'Zoning Optimization with AI',
        body: 'Voids found in satellite images were linked into a public ground-floor path (Crack), and Galapagos explored the layout of Green (gardens) and Void across the remaining 105 cells. The criteria were daylight on the ground-floor path, distance between gardens and the program-to-void ratio. Shown are eight frames from the search and the final choice; the scores are example values that illustrate the evaluation.',
      },

      // 8. Search frames & score chart (Full width)
      {
        type: 'image',
        src: '/images/projects/crack-link/search_frames.webp',
        alt: 'Eight zoning options from the Galapagos search with an overall fitness chart',
        size: 'full',
        caption: 'Frames 01–08 from the search; 08 was selected.',
      },

      // 9. From zoning to architecture
      {
        type: 'text',
        heading: 'From Zoning to Architecture',
        body: 'Circulation and programs were developed from Option 08. A library and exhibition/pop-up spaces line the public ground path, with offices above. Green became gardens and terraces, and Void became the atrium and grand stair linking the floors. The two images compare zoning and architecture from the same viewpoint.',
      },

      // 10. Zoning & architecture (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/crack-link/zoning_option08.webp',
          alt: 'Final zoning, Option 08, with green and void cells on the site',
          caption: 'Final zoning — Option 08.',
        },
        right: {
          src: '/images/projects/crack-link/architecture_iso.webp',
          alt: 'Axonometric of the building from the same viewpoint',
          caption: 'Architecture — building plan.',
        },
      },

      // 11. Architect's role (Full width)
      {
        type: 'image',
        src: '/images/projects/crack-link/role_diagram.webp',
        alt: 'Diagram of the architect’s interventions alongside segmentation and the Galapagos search',
        size: 'full',
        caption: 'Architect’s role & responsibility in the AI era — the design goal, the criteria and the spatial design stay with the architect.',
      },

      // 12. Sindoh identity
      {
        type: 'text',
        heading: 'Sindoh Identity — From Printing to Louvers',
        body: 'Printing builds a surface by stamping the same lines and dots again and again. Drawing on Sindoh’s printing technology, thin louvers stand in a steady rhythm to form the façade, with spacing, rotation and twist controlling openness. At the public ground floor wide spacing opens views in and out; on the office floors a 15° rotation filters sun and views. Some louvers twist 90° along their height, so the CI color painted on one face appears depending on where you stand.',
      },

      // 13. Louvers (Full width)
      {
        type: 'image',
        src: '/images/projects/crack-link/louvers.webp',
        alt: 'North façade louvers by floor with spacing, rotation, twist and CI colors',
        size: 'full',
        caption: 'North façade — louver spacing, rotation and twist by floor, and the four CI colors.',
      },

      // 14. Ground path & sky street (Text Left, Image Right)
      {
        type: 'text-left-image-right',
        heading: 'Ground Path & Sky Street',
        body: 'On the ground floor, a library, exhibitions and a café line the path that crosses the site; walking by, you see inside and can step straight into any space. The third floor links reading, seminar and making spaces along the open void and the sky street. From the ground path, stairs and terraces lead up to the public spaces above, so each floor’s programs and gardens can be used together.',
        image: {
          src: '/images/projects/crack-link/interior.webp',
          alt: 'Atrium with a grand stair, bookshelves and a reader in the foreground',
          caption: 'The atrium and grand stair of the open library.',
        },
      },

      // 15. Plans (Side-by-side pair)
      {
        type: 'image-pair',
        left: {
          src: '/images/projects/crack-link/plan_1f.webp',
          alt: 'First floor plan',
          caption: '1F plan.',
        },
        right: {
          src: '/images/projects/crack-link/plan_3f.webp',
          alt: 'Third floor plan',
          caption: '3F plan.',
        },
      },

      // 16. Section perspective (Full width)
      {
        type: 'image',
        src: '/images/projects/crack-link/section.webp',
        alt: 'Section perspective through the site between Sindoh HQ and Sindoh-owned land',
        size: 'full',
        caption: 'Section perspective — gardens, atrium and terraces through every floor.',
      },

      // 17. Workshop
      {
        type: 'text',
        heading: 'Workshop',
        body: 'A workshop proposal developed at the 23rd SAMOO Design Workshop (SDW), August 2026.',
      },
    ],
  },
];

export default projects;
