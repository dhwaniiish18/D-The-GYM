// CENTRAL PHOTO LIST. To add a photo: put the file in public/images/<folder>/ and add ONE line to GALLERY.
// "cat" must match a name in CATS. A category appears on the website automatically once it has a photo.
export const CATS = ["Bodybuilding Competitions","International Championships","Athletes","Coach Bhupender Sharma","Training Sessions","Historical Moments","Team Photographs","Gym Community"];

export const GALLERY = [
  { src: "/images/competitions/competition-vintage-pose-no81.jpg", cat: "Historical Moments", alt: "Vintage photograph of a bodybuilder posing on stage with arms overhead, competitor number 81" },
  { src: "/images/competitions/competition-vintage-double-biceps.jpg", cat: "Historical Moments", alt: "Vintage photograph of a bodybuilder hitting a front double biceps pose on stage" },
  { src: "/images/competitions/competition-trophy-presentation-01.jpg", cat: "Bodybuilding Competitions", alt: "Athlete holding a trophy beside a man in a white shirt and tie in an indoor competition hall" },
  { src: "/images/competitions/competition-athlete-flag-statuette.jpg", cat: "Bodybuilding Competitions", alt: "Athlete wearing the Indian flag and holding a bodybuilding statuette trophy beside an official in a blazer" },
  { src: "/images/competitions/competition-female-athlete-flag-certificate.jpg", cat: "Bodybuilding Competitions", alt: "Female physique athlete draped in the Indian flag beside a man in a dark suit, with a certificate and trophy" },
  { src: "/images/competitions/competition-female-athlete-blue-trophy.jpg", cat: "Bodybuilding Competitions", alt: "Female athlete holding a blue trophy beside a man in a navy blazer backstage" },
  { src: "/images/competitions/competition-female-athlete-backstage.jpg", cat: "Bodybuilding Competitions", alt: "Female physique athlete posing backstage beside a man in a navy blazer" },
  { src: "/images/international/international-ibff-trophy-flag-01.jpg", cat: "International Championships", alt: "Competitor holding a large trophy and draped in the Indian flag, beside an official in a suit" },
  { src: "/images/international/international-trophies-stage-01.jpg", cat: "International Championships", alt: "Athlete posing with two trophies beside a man in black on a championship stage" },
  { src: "/images/international/international-ibff-podium-01.jpg", cat: "International Championships", alt: "Athlete holding the Indian flag on the first-place podium step at an IBFF championship" },
  { src: "/images/athletes/team-welcome-home-delhi.jpg", cat: "Team Photographs", alt: "Crowd welcoming the Indian team home with garlands and trophies under a Delhi Body Builders Association banner" },
  { src: "/images/athletes/team-handshake-gym-2018.jpg", cat: "Team Photographs", alt: "Two men shaking hands inside a gym, photo dated 16 August 2018" },
  { src: "/images/coach/bhupender-sharma-portrait-01.jpg", cat: "Coach Bhupender Sharma", alt: "Portrait of coach Bhupender Sharma in an India Body Building blazer" },
];

// Transformations slider: { before: "/images/transformations/x-before.jpg", after: "/images/transformations/x-after.jpg", label: "Name" }
export const BEFORE_AFTER = [];

// Single featured images. coach = Bhupender Sharma profile photo, hero = full-screen top image.
export const IMG = { logo: "/images/brand/logo-gold.png", hero: "", coach: "/images/coach/bhupender-sharma-portrait-01.jpg", asia: "/images/international/international-asian-championship-2012-team.jpg" };

// Photo for each training card (add more lines as training photos arrive). pos = which part of the photo stays visible.
export const PROGRAM_PHOTOS = {
  "Men’s Training|Bodybuilding": { src: "/images/training-programs/mens-training/bodybuilding-heavy-dumbbell-curl.jpg", pos: "center 60%", alt: "Muscular bodybuilder performing a heavy dumbbell curl in a black-and-white gym photograph" },
  "Men’s Training|Strength Training": { src: "/images/training-programs/mens-training/strength-barbell-curl.jpg", pos: "30% center", alt: "Man performing a barbell curl in a dimly lit gym, black-and-white photograph" },
  "Men’s Training|Muscle Building": { src: "/images/training-programs/mens-training/muscle-building-cable-training.jpg", pos: "center 40%", alt: "Man training at a cable machine in a dark gym" },
  "Men’s Training|Weight Loss and Transformation": { src: "/images/training-programs/mens-training/weight-loss-battle-rope-conditioning.jpg", pos: "center 20%", alt: "Man training with battle ropes in a gym" },
  "Men’s Training|Personal Training": { src: "/images/coach/bhupender-sharma-portrait-01.jpg", pos: "center 10%", alt: "Portrait of coach Bhupender Sharma in an India Body Building blazer" },
  "Men’s Training|Professional Bodybuilding Competition Preparation": { src: "/images/international/international-trophies-stage-01.jpg", pos: "center top", alt: "Bodybuilder posing on stage with two trophies beside a man in black at a championship" },
  "Women’s Training|Women’s Fitness": { src: "/images/training-programs/womens-training/womens-fitness-dumbbell-lunge.jpg", pos: "center 70%", alt: "Woman doing a dumbbell lunge in a gym at sunset" },
  "Women’s Training|Strength and Conditioning": { src: "/images/training-programs/womens-training/strength-conditioning-dumbbell-sled.jpg", pos: "center 70%", alt: "Woman holding dumbbells in a gym with turf and sled equipment, seen from behind" },
  "Women’s Training|Weight Management": { src: "/images/training-programs/womens-training/weight-management-waist-measure.jpg", pos: "center 5%", alt: "Smiling woman in sportswear measuring her waist with a tape measure" },
  "Women’s Training|Body Toning": { src: "/images/training-programs/womens-training/body-toning-floor-mobility.jpg", pos: "center 10%", alt: "Woman stretching on a gym floor with kettlebells and a foam roller nearby" },
  "Competition Training|Men’s Bodybuilding Competitions": { src: "/images/international/international-ibff-podium-01.jpg", pos: "50% center", alt: "Athlete holding the Indian flag on the first-place podium step at an IBFF championship" },
  "Competition Training|Professional Athlete Preparation": { src: "/images/competitions/competition-trophy-presentation-01.jpg", pos: "center 30%", alt: "Athlete holding a trophy beside a man in a white shirt and tie in an indoor competition hall" },
  "Competition Training|Competition Posing and Conditioning": { src: "/images/competitions/competition-vintage-pose-no81.jpg", pos: "center", alt: "Vintage photograph of a bodybuilder posing on stage with arms overhead, competitor number 81" },
  "Competition Training|International Competition Preparation": { src: "/images/international/international-ibff-trophy-flag-01.jpg", pos: "center 25%", alt: "Competitor holding a large trophy and draped in the Indian flag, beside an official in a suit" },
  // Still needed: "Women’s Training|Personal Training"  (key format: "Group|Program name")
};

// Photos shown in the "Fitness has no gender" section (men and women).
export const UNISEX_PHOTOS = [
  { src: "/images/competitions/competition-female-athlete-flag-certificate.jpg", alt: "Female physique athlete draped in the Indian flag beside a man in a dark suit, with a certificate and trophy" },
  { src: "/images/international/international-ibff-trophy-flag-01.jpg", alt: "Competitor holding a large trophy and draped in the Indian flag, beside an official in a suit" },
  { src: "/images/competitions/competition-female-athlete-blue-trophy.jpg", alt: "Female athlete holding a blue trophy beside a man in a navy blazer backstage" },
  { src: "/images/competitions/competition-athlete-flag-statuette.jpg", alt: "Athlete wearing the Indian flag and holding a bodybuilding statuette trophy beside an official in a blazer" },
];

// "Your space" gallery: add real photos of the gym interior, equipment and members training. The section appears once it has photos.
export const GYM_PHOTOS = [];
