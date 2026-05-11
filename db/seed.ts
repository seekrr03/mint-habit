import 'dotenv/config';
import { db } from './index';
import { featuresDictionary } from './schema';

export const seedFeatures = [
  // --- 1. CORE HABIT TRACKING (20 Features) ---
  { featureName: "Daily Water Intake Target", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Prenatal Vitamin Checklist", category: "Core Habit", componentType: "BooleanToggle" as const },
  { featureName: "Iron / Calcium Supplement Tracker", category: "Core Habit", componentType: "BooleanToggle" as const },
  { featureName: "Kegel Exercise Counter & Timer", category: "Core Habit", componentType: "Timer" as const },
  { featureName: "Daily Step Goal Progress", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Sleep Duration & Quality", category: "Core Habit", componentType: "Slider" as const },
  { featureName: "Prenatal Yoga Minutes", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Screen-time Wind Down", category: "Core Habit", componentType: "BooleanToggle" as const },
  { featureName: "Caffeine Limit Tracker (mg)", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Daily Mood Selector", category: "Core Habit", componentType: "MarkdownText" as const },
  { featureName: "Gratitude Journal", category: "Core Habit", componentType: "MarkdownText" as const },
  { featureName: "Daily Protein Target (g)", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Energy Level Scale", category: "Core Habit", componentType: "Slider" as const },
  { featureName: "Sugar Limit Tracker", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Me Time Minutes", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Partner Connection Log", category: "Core Habit", componentType: "BooleanToggle" as const },
  { featureName: "Reading / Nesting Minutes", category: "Core Habit", componentType: "IntegerCounter" as const },
  { featureName: "Posture Check Reminder", category: "Core Habit", componentType: "BooleanToggle" as const },
  { featureName: "Blood Pressure Routine Log", category: "Core Habit", componentType: "BooleanToggle" as const },
  { featureName: "Breathwork / Meditation Timer", category: "Core Habit", componentType: "Timer" as const },

  // --- 2. PREGNANCY HEALTH & SYMPTOMS (20 Features) ---
  { featureName: "Morning Sickness Log", category: "Pregnancy Health", componentType: "MarkdownText" as const },
  { featureName: "Weight Gain Charting", category: "Pregnancy Health", componentType: "IntegerCounter" as const },
  { featureName: "Blood Sugar Tracker", category: "Pregnancy Health", componentType: "IntegerCounter" as const },
  { featureName: "Fetal Kick Counter", category: "Pregnancy Health", componentType: "IntegerCounter" as const },
  { featureName: "Contraction Timer", category: "Pregnancy Health", componentType: "Timer" as const },
  { featureName: "Heartburn Intensity", category: "Pregnancy Health", componentType: "Slider" as const },
  { featureName: "Swelling / Edema Log", category: "Pregnancy Health", componentType: "BooleanToggle" as const },
  { featureName: "Food Cravings Database", category: "Pregnancy Health", componentType: "MarkdownText" as const },
  { featureName: "Food Aversions List", category: "Pregnancy Health", componentType: "MarkdownText" as const },
  { featureName: "Bump Photo Gallery Notes", category: "Pregnancy Health", componentType: "MarkdownText" as const },
  { featureName: "Body Measurements (Waist/Hips)", category: "Pregnancy Health", componentType: "IntegerCounter" as const },
  { featureName: "Left-Side Sleep Positioning", category: "Pregnancy Health", componentType: "BooleanToggle" as const },
  { featureName: "Braxton Hicks Tracker", category: "Pregnancy Health", componentType: "IntegerCounter" as const },
  { featureName: "Mucus Plug / Water Breaking", category: "Pregnancy Health", componentType: "BooleanToggle" as const },
  { featureName: "Restless Leg Syndrome (RLS)", category: "Pregnancy Health", componentType: "Slider" as const },
  { featureName: "Basal Body Temperature", category: "Pregnancy Health", componentType: "IntegerCounter" as const },
  { featureName: "Resting Heart Rate Monitor", category: "Pregnancy Health", componentType: "IntegerCounter" as const },
  { featureName: "Cramping / Spotting Notes", category: "Pregnancy Health", componentType: "MarkdownText" as const },
  { featureName: "Bleeding Gums Tracker", category: "Pregnancy Health", componentType: "BooleanToggle" as const },
  { featureName: "Sciatica / Pelvic Pain Scale", category: "Pregnancy Health", componentType: "Slider" as const },

  // --- 3. MEDICAL, PREP & ORGANIZATION (20 Features) ---
  { featureName: "OBGYN Appointment Calendar", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Questions for the Doctor", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Ultrasound Scan Vault Notes", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Lab Results Dashboard", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Medication & Allergy Profile", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Vaccination Log (TDAP/Flu)", category: "Medical & Prep", componentType: "BooleanToggle" as const },
  { featureName: "Birth Plan Builder", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Hospital Bag Checklist: Mom", category: "Medical & Prep", componentType: "BooleanToggle" as const },
  { featureName: "Hospital Bag Checklist: Baby", category: "Medical & Prep", componentType: "BooleanToggle" as const },
  { featureName: "Hospital Bag Checklist: Partner", category: "Medical & Prep", componentType: "BooleanToggle" as const },
  { featureName: "Baby Name Database", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Nursery Build Budget Tracker", category: "Medical & Prep", componentType: "IntegerCounter" as const },
  { featureName: "Baby Gear Inventory Kanban", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Baby Shower Guest List & RSVPs", category: "Medical & Prep", componentType: "IntegerCounter" as const },
  { featureName: "Thank You Note Tracker", category: "Medical & Prep", componentType: "IntegerCounter" as const },
  { featureName: "Maternity Leave Handoff Tasks", category: "Medical & Prep", componentType: "MarkdownText" as const },
  { featureName: "Pediatrician Interview Checklist", category: "Medical & Prep", componentType: "BooleanToggle" as const },
  { featureName: "Childcare Waitlist Tracker", category: "Medical & Prep", componentType: "BooleanToggle" as const },
  { featureName: "Insurance Pre-registration", category: "Medical & Prep", componentType: "BooleanToggle" as const },
  { featureName: "Birth Announcement Drafts", category: "Medical & Prep", componentType: "MarkdownText" as const },

  // --- 4. POSTPARTUM RECOVERY FOR MOM (20 Features) ---
  { featureName: "Lochia / Postpartum Bleeding", category: "Postpartum Recovery", componentType: "Slider" as const },
  { featureName: "Perineal Healing Log", category: "Postpartum Recovery", componentType: "Slider" as const },
  { featureName: "C-Section Incision Healing", category: "Postpartum Recovery", componentType: "Slider" as const },
  { featureName: "Pain Meds Timer (Tylenol/Motrin)", category: "Postpartum Recovery", componentType: "Timer" as const },
  { featureName: "PPD / Mood Assessment Scale", category: "Postpartum Recovery", componentType: "Slider" as const },
  { featureName: "Pelvic Floor Rehab Progress", category: "Postpartum Recovery", componentType: "IntegerCounter" as const },
  { featureName: "Breastfeeding / Pumping Output (oz)", category: "Postpartum Recovery", componentType: "IntegerCounter" as const },
  { featureName: "Nipple Pain / Lactation Notes", category: "Postpartum Recovery", componentType: "MarkdownText" as const },
  { featureName: "Lactation Calorie Tracker", category: "Postpartum Recovery", componentType: "IntegerCounter" as const },
  { featureName: "Sleep Deprivation Streak Log", category: "Postpartum Recovery", componentType: "IntegerCounter" as const },
  { featureName: "Postpartum Hair Loss Monitor", category: "Postpartum Recovery", componentType: "Slider" as const },
  { featureName: "First Menstrual Cycle Return", category: "Postpartum Recovery", componentType: "BooleanToggle" as const },
  { featureName: "Body Neutrality Journal", category: "Postpartum Recovery", componentType: "MarkdownText" as const },
  { featureName: "Return to Exercise Milestones", category: "Postpartum Recovery", componentType: "BooleanToggle" as const },
  { featureName: "Diastasis Recti Healing Log", category: "Postpartum Recovery", componentType: "Slider" as const },
  { featureName: "Village Help / Meal Train Scheduler", category: "Postpartum Recovery", componentType: "MarkdownText" as const },
  { featureName: "Intimacy / Libido Return Tracker", category: "Postpartum Recovery", componentType: "Slider" as const },
  { featureName: "Lactation Consultant Notes", category: "Postpartum Recovery", componentType: "MarkdownText" as const },
  { featureName: "Therapy / Counseling Log", category: "Postpartum Recovery", componentType: "MarkdownText" as const },
  { featureName: "Postpartum Vitamin Tracker", category: "Postpartum Recovery", componentType: "BooleanToggle" as const },

  // --- 5. NEWBORN TRACKING 0-6 MONTHS (20 Features) ---
  { featureName: "Nursing Timer (Left Breast)", category: "Newborn Tracking", componentType: "Timer" as const },
  { featureName: "Nursing Timer (Right Breast)", category: "Newborn Tracking", componentType: "Timer" as const },
  { featureName: "Bottle Feeding Log (oz/ml)", category: "Newborn Tracking", componentType: "IntegerCounter" as const },
  { featureName: "Wet Diaper Counter", category: "Newborn Tracking", componentType: "IntegerCounter" as const },
  { featureName: "Dirty Diaper Counter", category: "Newborn Tracking", componentType: "IntegerCounter" as const },
  { featureName: "Wake Window / Nap Tracker", category: "Newborn Tracking", componentType: "Timer" as const },
  { featureName: "Growth Chart Percentiles", category: "Newborn Tracking", componentType: "IntegerCounter" as const },
  { featureName: "Tummy Time Timer", category: "Newborn Tracking", componentType: "Timer" as const },
  { featureName: "Developmental Milestone Checklist", category: "Newborn Tracking", componentType: "BooleanToggle" as const },
  { featureName: "Baby Vaccination Tracker", category: "Newborn Tracking", componentType: "BooleanToggle" as const },
  { featureName: "Fever / Temperature Log", category: "Newborn Tracking", componentType: "IntegerCounter" as const },
  { featureName: "Baby Medication Schedule", category: "Newborn Tracking", componentType: "BooleanToggle" as const },
  { featureName: "Solid Food / Allergy Intro Log", category: "Newborn Tracking", componentType: "MarkdownText" as const },
  { featureName: "Bath Time Tracker", category: "Newborn Tracking", componentType: "BooleanToggle" as const },
  { featureName: "Fussiness / Colic Hour Log", category: "Newborn Tracking", componentType: "Timer" as const },
  { featureName: "Freezer Milk Stash Inventory", category: "Newborn Tracking", componentType: "IntegerCounter" as const },
  { featureName: "Pacifier / Soothing Effectiveness", category: "Newborn Tracking", componentType: "Slider" as const },
  { featureName: "Sleep Environment Variables", category: "Newborn Tracking", componentType: "MarkdownText" as const },
  { featureName: "Diaper Rash Treatment Log", category: "Newborn Tracking", componentType: "BooleanToggle" as const },
  { featureName: "Clothing Size Transition Log", category: "Newborn Tracking", componentType: "BooleanToggle" as const }
];

async function main() {
  console.log('Seeding database with features...');
  try {
    // Clear out existing features to avoid duplicates on re-runs during dev
    // (A real production seed might use onConflictDoNothing instead)
    await db.delete(featuresDictionary);
    
    await db.insert(featuresDictionary).values(seedFeatures);
    
    console.log(`Successfully seeded ${seedFeatures.length} features!`);
  } catch (error) {
    console.error('Error seeding data: ', error);
  } finally {
    process.exit(0);
  }
}

main();
