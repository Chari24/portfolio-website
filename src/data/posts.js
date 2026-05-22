export const posts = [
  {
    id: 1,
    title: 'The Physics of UI Layouts: Anti-Gravity Floating',
    date: 'May 12, 2026',
    readTime: '5 min read',
    cat: 'Motion Design',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&h=400&q=80',
    subtitle: 'Incorporating natural physical behaviors into modern digital interfaces.',
    intro: 'Traditional web layouts are static. But adding subtle micro-animations that mimic physics makes interfaces feel tactile, responsive, and premium.',
    paragraphs: [
      {
        heading: 'Why Physics in UI Matters',
        text: 'In the physical world, nothing moves instantly. Everything has inertia, weight, and friction. When digital interfaces ignore these rules, they can feel synthetic and jarring. By introducing anti-gravity drift and ease-in-out physics, we make elements feel organic and alive.'
      },
      {
        heading: 'Implementing the Drift',
        text: 'Using CSS custom keyframes or Framer Motion transitions, we implement non-linear curves that oscillate over 4.5 to 6 seconds. This slow, continuous cycle prevents visual noise while keeping the screen dynamic. A slight rotational offset (e.g. 1.5 to 2 degrees) adds a sense of weightlessness.'
      },
      {
        heading: 'User Experience Impact',
        text: 'Tactile motion physics are proven to boost dwell time and engagement. When interactive elements respond to hovering with magnetic pull and slow deceleration, users are naturally encouraged to click and explore.'
      }
    ]
  },
  {
    id: 2,
    title: 'Vibrant Orange: Creating Striking Design Accents',
    date: 'Apr 28, 2026',
    readTime: '4 min read',
    cat: 'Color Theory',
    img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&h=400&q=80',
    subtitle: 'How color hierarchy guides user attention and builds brand character.',
    intro: 'Using a primary neutral backdrop paired with a single, highly energetic accent color is a staple of contemporary premium web design.',
    paragraphs: [
      {
        heading: 'The Psychology of Brand Orange',
        text: 'Brand orange (#FF4B2B) represents energy, enthusiasm, and focus. In interfaces designed for tech startups and designers, it serves as a beacon of activity, contrasting against clean background grids.'
      },
      {
        heading: 'The 60-30-10 Rule in Action',
        text: 'To avoid overwhelming the user, we adhere strictly to layout proportions: 60% dominant light/dark neutral tones (the foundation), 30% secondary structural borders or typography, and 10% vibrant orange accents reserved exclusively for key CTA buttons and highlighted badges.'
      },
      {
        heading: 'Guiding User Conversion',
        text: 'By isolating orange to interactive endpoints, we establish an intuitive visual language. Users instantly know what can be clicked, leading to higher conversions and smoother navigation flows.'
      }
    ]
  },
  {
    id: 3,
    title: 'Mastering Figma Design Systems in 2026',
    date: 'Mar 15, 2026',
    readTime: '8 min read',
    cat: 'Design System',
    img: '/images/figma-design-systems.png',
    subtitle: 'Building reusable component structures and unified token architectures.',
    intro: 'Design systems are the backbone of modern rapid product development. Figma\'s 2026 layout variables allow closer integration between design files and front-end codebases than ever before.',
    paragraphs: [
      {
        heading: 'Establishing the Token Architecture',
        text: 'We define core styles (spacing scales, border radii, font sizes, and HSL colors) as design tokens. These tokens are mapped to Figma variables and translated directly to CSS custom properties (@theme) in our front-end builds.'
      },
      {
        heading: 'Designing for Modular Scale',
        text: 'Every component must be atomic. By designing independent buttons, inputs, and cards that accept flexible contents, we ensure layouts don\'t break when content changes. Autolayout coordinates all spacing automatically.'
      },
      {
        heading: 'Bridging Design and Development',
        text: 'A design system is only as good as its code alignment. Using automated developer handoff plugins, design variations in Figma compile directly into Tailwind configurations, keeping both platforms in perfect parity.'
      }
    ]
  },
  {
    id: 4,
    title: 'The Art of Minimalist Typography in Web Design',
    date: 'May 20, 2026',
    readTime: '6 min read',
    cat: 'Typography',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&h=400&q=80',
    subtitle: 'Exploring the balance between negative space, hierarchy, and readable type scales.',
    intro: 'Typography is the voice of your interface. Minimizing fonts and optimizing scale creates clean, authoritative layouts.',
    paragraphs: [
      {
        heading: 'Limiting the Typeface Family',
        text: 'Using more than two typeface families often results in visual clutter. For a modern, premium look, stick to one variable font family (like Outfit or Inter) and utilize different font weights, letter spacing, and line heights to establish hierarchy.'
      },
      {
        heading: 'The Golden Line Height and Spacing',
        text: 'Text readability depends heavily on spacing. For body text, keep line height between 1.5 and 1.625, and limit line widths to 60-70 characters. Wider text blocks tire the eye, while cramped lines disrupt reading flows.'
      },
      {
        heading: 'Negative Space as a Structure',
        text: 'Embrace empty spaces. Giving titles and paragraphs generous padding emphasizes their importance and allows the reader\'s eye to rest, creating a high-end editorial feel.'
      }
    ]
  },
  {
    id: 5,
    title: 'Building Micro-interactions with Framer Motion',
    date: 'May 05, 2026',
    readTime: '7 min read',
    cat: 'Motion Design',
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&h=400&q=80',
    subtitle: 'Creating delightful interactive moments that respond instantly to user behavior.',
    intro: 'Micro-interactions are the fine details that bridge the gap between human intent and computer reaction.',
    paragraphs: [
      {
        heading: 'State Transitions and Feedback',
        text: 'A button should never just toggle; it should press down, spring back, and provide immediate visual acknowledgment. In Framer Motion, utilizing the whileTap={{ scale: 0.95 }} and whileHover={{ scale: 1.02 }} properties makes digital elements feel physically responsive.'
      },
      {
        heading: 'Spring Physics vs. Linear Easing',
        text: 'Linear transitions feel robotic. Real-world motion is governed by mass and spring dynamics. Using stiffness and damping parameters in your transition configurations creates smooth, elastic animations that look natural.'
      },
      {
        heading: 'Exit Animations and Layout Animations',
        text: 'Animating elements into view is simple, but animating their departure or shifting sibling components smoothly requires AnimatePresence and layout props. These features prevent sudden layout jumps and maintain fluid visual continuity.'
      }
    ]
  },
  {
    id: 6,
    title: 'From Wireframe to Code: The Developer Handoff',
    date: 'Mar 30, 2026',
    readTime: '6 min read',
    cat: 'Workflow',
    img: '/images/wireframes-on-desk.png',
    subtitle: 'Bridging the gap between designer intent and developer execution.',
    intro: 'A design is only as good as its final implementation. Effective handoff processes save development hours and prevent design regression.',
    paragraphs: [
      {
        heading: 'Redlining and Design Documentation',
        text: 'Designers must document component states (hover, active, disabled) and layout specs clearly. Standardizing token names for colors, spacing, and typography ensures developer implementations precisely match design variables.'
      },
      {
        heading: 'Interactive Prototyping',
        text: 'Interactive prototypes demonstrate transition velocities, easing, and overlay positioning. Rather than guessing, developers can reference animated flows to replicate interactive physics accurately.'
      },
      {
        heading: 'Continuous Collaboration',
        text: 'Handoff is not a single event; it is an ongoing dialogue. Running regular design QA sessions throughout the coding cycle catches alignment issues early and reinforces a high standard of polish.'
      }
    ]
  }
];
