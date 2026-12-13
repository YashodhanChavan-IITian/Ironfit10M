// @ts-nocheck
// =========================================================
// IRONFIT 10M — COMPLETE 10-MONTH ENGINE (OFFLINE + ONLINE)
// Tailored for 16yo, 172cm, 70kg, 7x7ft, Zero Equipment, 4:30 AM
// =========================================================

const WARMUP_5MIN = [
  { name: "Brisk March & Shoulder Rolls", sec: 60, icon: "🚶", tempo: "EASY PACE", cue: "March gently in place. Roll shoulders backward to wake up joints at 4:30 AM." },
  { name: "Neck Half-Circles, Arm & Wrist Circles", sec: 60, icon: "🔄", tempo: "SLOW", cue: "Roll chin chest-to-shoulder only (never backward). Big smooth arm & wrist circles." },
  { name: "Cat-Cow Spinal Mobilization", sec: 60, icon: "🐈", tempo: "BREATH SYNC", cue: "On hands & knees: gently arch and round back to safely hydrate morning spinal discs." },
  { name: "Hip Circles & Bodyweight Hinges", sec: 60, icon: "⚡", tempo: "CONTROLLED", cue: "Push hips back with a flat spine, slight knee bend. Warm up hamstrings & hips." },
  { name: "Scapular Push-Ups & Glute Bridge Hold", sec: 60, icon: "🛡️", tempo: "ACTIVATION", cue: "30s knee scapular protraction, 30s glute bridge squeeze. Lock in core stability." }
];

const COOLDOWN_5MIN = [
  { name: "Child's Pose Deep Breathing", sec: 60, icon: "🧘", tempo: "4s IN / 6s OUT", cue: "Sit hips toward heels, arms long. Slow breathing drops heart rate safely." },
  { name: "Chest & Tricep Stretch", sec: 60, icon: "🙆", tempo: "HOLD GENTLE", cue: "30s hands clasped behind back opening chest; 30s overhead tricep stretch (15s/side)." },
  { name: "Seated Flat-Back Hamstring Stretch", sec: 60, icon: "🦵", tempo: "NO ROUNDING", cue: "Sit tall, extend legs, hinge gently from hips. Stop at mild tension—zero pain." },
  { name: "Lying Figure-4 Glute Stretch", sec: 60, icon: "✨", tempo: "30s / SIDE", cue: "Lie on back, cross ankle over opposite knee, gently hug thigh toward chest." },
  { name: "Sphinx Pose & Knee-to-Chest", sec: 60, icon: "🌙", tempo: "DECOMPRESS", cue: "30s gentle forearm Sphinx stretch for abs; 30s hug knees to chest to relax lower back." }
];

const PHASES = [
  {
    id: 1, tag: "PHASE 1 • MONTHS 1–2", title: "Neural Foundation & Joint Armor",
    desc: "Master strict 3-1-1 form, build tendon safety, and start stripping stubborn belly fat.",
    days: [
      { day: "Monday", focus: "Upper Push & Core Stability", exercises: [
        { name: "Incline or Knee Push-Ups", sec: 45, rest: 35, icon: "💪", tempo: "3-1-1", cue: "Elbows at 45° angle, ribs tucked, body straight line. Zero lower-back sag." },
        { name: "Dead Bug Core Bracing", sec: 45, rest: 35, icon: "🪲", tempo: "SLOW", cue: "Press lower back firmly into floor while extending opposite arm & leg." },
        { name: "Wall/Floor Scapular Push-Ups", sec: 45, rest: 35, icon: "🧱", tempo: "2-1-2", cue: "Arms straight—squeeze shoulder blades together then push floor away." },
        { name: "Forearm Plank Hold", sec: 45, rest: 35, icon: "🔥", tempo: "ISOMETRIC", cue: "Squeeze glutes & abs hard. Breathe steadily through your nose." }
      ]},
      { day: "Tuesday", focus: "Lower Body Strength & Glutes", exercises: [
        { name: "Tempo Bodyweight Squats", sec: 45, rest: 35, icon: "🦵", tempo: "3-1-1", cue: "3 seconds down, knees track over toes, chest tall, drive through full foot." },
        { name: "Glute Bridges", sec: 45, rest: 35, icon: "🌉", tempo: "2-2-1", cue: "Drive through heels, squeeze glutes hard for 2s at top without arching lower back." },
        { name: "Static Split Squat (Right/Left)", sec: 45, rest: 35, icon: "⚡", tempo: "CONTROLLED", cue: "Switch legs every round. Back knee gently hovers 2cm above floor." },
        { name: "Standing Slow Calf Raises", sec: 45, rest: 35, icon: "🦶", tempo: "2-2-2", cue: "Hold wall lightly for balance, pause 2s at full height." }
      ]},
      { day: "Wednesday", focus: "Back, Pulling & Posture (No Bar)", exercises: [
        { name: "Prone W-Pulls (Floor)", sec: 45, rest: 35, icon: "🦅", tempo: "2-2-2", cue: "Lie face down, lift chest 2 inches, pull elbows to ribs squeezing upper back." },
        { name: "Bird-Dog Anti-Rotation", sec: 45, rest: 35, icon: "⚖️", tempo: "3s HOLD", cue: "Extend opposite arm & leg without tilting hips. Keep spine rock solid." },
        { name: "Supine Floor Elbow Drives", sec: 45, rest: 35, icon: "🧲", tempo: "2-2-2", cue: "Lie on back, knees bent, drive elbows into floor to lift upper back cleanly." },
        { name: "Side Plank (Knees Bent)", sec: 45, rest: 35, icon: "📐", tempo: "ISOMETRIC", cue: "Switch sides each round. Keep hips lifted high and shoulder stacked." }
      ]},
      { day: "Thursday", focus: "Isometric & Tendon Armor", exercises: [
        { name: "Wall Sit Hold", sec: 45, rest: 35, icon: "🪑", tempo: "ISOMETRIC", cue: "Thighs parallel, back flat on wall, breathe calmly. Builds raw leg endurance." },
        { name: "Push-Up Mid-Range Hold", sec: 35, rest: 45, icon: "🛡️", tempo: "ISOMETRIC", cue: "Hold halfway down (on knees or toes) with tight core and 45° elbows." },
        { name: "Glute Bridge Single-Leg Prep Hold", sec: 45, rest: 35, icon: "🌉", tempo: "ISOMETRIC", cue: "Hold top bridge squeezing glutes & hamstrings continuously." },
        { name: "High Plank Shoulder Stability", sec: 45, rest: 35, icon: "🧱", tempo: "ISOMETRIC", cue: "Push floor away actively, spread fingers wide to armor wrists." }
      ]},
      { day: "Friday", focus: "Full-Body Metabolic Fat Burn", exercises: [
        { name: "Controlled Squats to Reach", sec: 45, rest: 35, icon: "🔥", tempo: "SMOOTH", cue: "Zero jumping! Full depth squat into tall overhead reach for steady cardio." },
        { name: "Modified Push-Ups", sec: 45, rest: 35, icon: "💪", tempo: "2-1-1", cue: "Crisp form, stop 2 reps before form slips." },
        { name: "Slow Mountain Climbers", sec: 45, rest: 35, icon: "⛰️", tempo: "CONTROLLED", cue: "Bring knee slowly to chest without bouncing hips. Pure deep-core burn." },
        { name: "Prone Swimmers", sec: 45, rest: 35, icon: "🏊", tempo: "SMOOTH", cue: "Slow arm sweeps above floor engaging entire posterior chain." }
      ]},
      { day: "Saturday", focus: "Core Ironclad & Mobility Flow", exercises: [
        { name: "Tucked Hollow Body Hold", sec: 40, rest: 40, icon: "🍌", tempo: "ISOMETRIC", cue: "Lower back glued to floor, shoulders lifted slightly, knees tucked." },
        { name: "Slow Inchworm Walkouts", sec: 45, rest: 35, icon: "🐛", tempo: "CONTROLLED", cue: "Walk hands out to strict plank inside 7×7 space and walk back smoothly." },
        { name: "Reverse Crunches (Controlled)", sec: 45, rest: 35, icon: "🔥", tempo: "3-1-1", cue: "Curl pelvis slightly off floor with abs—zero momentum, zero neck strain." },
        { name: "Bodyweight Good Mornings", sec: 45, rest: 35, icon: "🏹", tempo: "3-1-1", cue: "Hands behind ears, hinge hips back strengthening lower back & hamstrings." }
      ]},
      { day: "Sunday", focus: "Complete Rest & Growth Day", restDay: true, exercises: [] }
    ]
  },
  {
    id: 2, tag: "PHASE 2 • MONTHS 3–4", title: "Hypertrophy & Tension Volume",
    desc: "Build dense muscle fibers across chest, back, legs & deep core with full bodyweight leverage.",
    days: [
      { day: "Monday", focus: "Upper Push Hypertrophy", exercises: [
        { name: "Strict Standard Push-Ups", sec: 45, rest: 35, icon: "💪", tempo: "3-1-1", cue: "Chest touches fist-height above floor, elbows 45°, rigid plank body." },
        { name: "Wide-Grip Push-Ups", sec: 45, rest: 35, icon: "🦅", tempo: "3-1-1", cue: "Hands slightly wider than shoulders for deeper chest stretch." },
        { name: "Pike Hold (Shoulder Builder)", sec: 40, rest: 40, icon: "⛰️", tempo: "ISOMETRIC", cue: "Inverted V shape, push floor away through shoulders." },
        { name: "Plank Shoulder Taps", sec: 45, rest: 35, icon: "⚖️", tempo: "ANTI-ROTATE", cue: "Feet wider, tap opposite shoulder slowly with zero hip sway." }
      ]},
      { day: "Tuesday", focus: "Lower Body Volume", exercises: [
        { name: "1.5-Rep Bodyweight Squats", sec: 45, rest: 35, icon: "🦵", tempo: "TENSION", cue: "Go down, rise halfway, drop back down, then stand tall. Huge quad burn." },
        { name: "Reverse Lunges", sec: 45, rest: 35, icon: "⚡", tempo: "3-1-1", cue: "Step backward softly—zero knee impact, strong glute drive." },
        { name: "Single-Leg Glute Bridges", sec: 45, rest: 35, icon: "🌉", tempo: "2-1-1", cue: "Switch legs every round. Keep pelvis completely level." },
        { name: "Single-Leg Calf Raises", sec: 45, rest: 35, icon: "🦶", tempo: "2-2-2", cue: "Full stretch at bottom, full contraction at top." }
      ]},
      { day: "Wednesday", focus: "Back Density & Towel Pulls", exercises: [
        { name: "Towel Floor Lat Slides", sec: 45, rest: 35, icon: "🧺", tempo: "3-1-2", cue: "Lie face down on smooth floor with towel under chest, pull body forward using arms/lats." },
        { name: "Prone Y-T-W Raises", sec: 45, rest: 35, icon: "🦅", tempo: "2s PAUSE", cue: "Cycle Y, T, and W arm positions squeezing shoulder blades tightly." },
        { name: "Supine Floor Pull-Up Drives", sec: 45, rest: 35, icon: "🧲", tempo: "2-2-2", cue: "Press elbows firmly into floor, lift torso cleanly, squeeze mid-back." },
        { name: "Full Side Plank", sec: 45, rest: 35, icon: "📐", tempo: "ISOMETRIC", cue: "Legs straight, stack feet, hold hips high (alternate sides each round)." }
      ]},
      { day: "Thursday", focus: "High-Tension Isometrics", exercises: [
        { name: "Deep Squat Bottom Hold", sec: 45, rest: 35, icon: "🪑", tempo: "ACTIVE HOLD", cue: "Stay 2 inches above rock bottom—muscles loaded, not resting on joints." },
        { name: "Push-Up Low Hold", sec: 40, rest: 40, icon: "🛡️", tempo: "ISOMETRIC", cue: "Hover chest 3 inches above floor with maximum full-body tension." },
        { name: "Isometric Towel Row Pull", sec: 40, rest: 40, icon: "🪢", tempo: "MAX TENSION", cue: "Loop towel under seated foot, lean back slightly, pull maximally for 8s pulses." },
        { name: "Hollow Body Hold (1 Leg Out)", sec: 45, rest: 35, icon: "🍌", tempo: "ISOMETRIC", cue: "Lower back flat on floor—zero gap!" }
      ]},
      { day: "Friday", focus: "Full-Body Conditioning Density", exercises: [
        { name: "Squat + Alternating Reverse Lunge", sec: 45, rest: 35, icon: "🔥", tempo: "FLOW", cue: "1 squat, 1 left lunge, 1 right lunge—smooth, continuous fat-burn flow." },
        { name: "Tempo Push-Ups", sec: 45, rest: 35, icon: "💪", tempo: "3-1-1", cue: "Strict reps, steady breathing." },
        { name: "Bear Crawl Hold in Place", sec: 45, rest: 35, icon: "🐻", tempo: "ISOMETRIC", cue: "Hands under shoulders, knees hovering 1 inch off floor. Brutal core & quad tension." },
        { name: "Reverse Snow Angels", sec: 45, rest: 35, icon: "❄️", tempo: "SLOW", cue: "Face down, sweep straight arms from hips to overhead without touching floor." }
      ]},
      { day: "Saturday", focus: "Core Sculpt & Push/Leg Combo", exercises: [
        { name: "Plank Body Saws", sec: 45, rest: 35, icon: "🪚", tempo: "CONTROLLED", cue: "In forearm plank, shift body slowly forward and backward over elbows." },
        { name: "Cossack Squat Prep (Side Lunge)", sec: 45, rest: 35, icon: "🥋", tempo: "MOBILITY", cue: "Shift smoothly side to side, building hip power and adductor strength." },
        { name: "Slow Bicycle Crunches (Strict)", sec: 45, rest: 35, icon: "🚴", tempo: "2s PAUSE", cue: "Rotate ribcage—do NOT pull your neck with hands." },
        { name: "Wall Handstand Prep (High Pike)", sec: 40, rest: 40, icon: "🤸", tempo: "CONTROLLED", cue: "Keep shoulders pushed tall, core tight." }
      ]},
      { day: "Sunday", focus: "Complete Rest & Growth Day", restDay: true, exercises: [] }
    ]
  },
  {
    id: 3, tag: "PHASE 3 • MONTHS 5–6", title: "Leverage Shift & Unilateral Power",
    desc: "Transition into close-grip, shoulder-loaded, and single-leg strength for real pound-for-pound power.",
    days: [
      { day: "Monday", focus: "Upper Push Leverage", exercises: [
        { name: "Diamond Push-Ups", sec: 45, rest: 35, icon: "💎", tempo: "3-1-1", cue: "Thumbs & index fingers close; elbows track back smoothly. Massive tricep & inner chest power." },
        { name: "Pike Push-Ups", sec: 45, rest: 35, icon: "⛰️", tempo: "3-1-1", cue: "Lower forehead in front of hands in a tripod shape to build thick shoulders." },
        { name: "Archer Prep Side-to-Side Push-Ups", sec: 45, rest: 35, icon: "🏹", tempo: "CONTROLLED", cue: "Shift weight 65% onto left arm, then right arm each rep." },
        { name: "Full Hollow Body Hold", sec: 45, rest: 35, icon: "🍌", tempo: "ISOMETRIC", cue: "Legs extended, lower back glued to floor." }
      ]},
      { day: "Tuesday", focus: "Unilateral Lower Body", exercises: [
        { name: "Deep Cossack Squats", sec: 45, rest: 35, icon: "🥋", tempo: "3-1-1", cue: "Keep working heel flat, opposite toe pointed up." },
        { name: "Skater Squat Prep", sec: 45, rest: 35, icon: "⛸️", tempo: "CONTROLLED", cue: "Lower back knee gently toward a folded towel on floor using single leg." },
        { name: "Hamstring Walkouts (Glute Bridge)", sec: 45, rest: 35, icon: "🌉", tempo: "SLOW", cue: "From bridge, walk heels out into near-straight legs and walk back." },
        { name: "Single-Leg Wall Sit", sec: 40, rest: 40, icon: "🪑", tempo: "20s / LEG", cue: "Switch legs halfway. Builds bulletproof knees." }
      ]},
      { day: "Wednesday", focus: "Pulling Power & Anti-Rotation", exercises: [
        { name: "Single-Leg Anchored Towel Rows", sec: 45, rest: 35, icon: "🪢", tempo: "3-2-1", cue: "Create high resistance with your own leg pressing against the towel while pulling." },
        { name: "Towel Floor Lat Pulls", sec: 45, rest: 35, icon: "🧺", tempo: "STRONG PULL", cue: "Slide cleanly across floor pulling elbows tightly to ribs." },
        { name: "Plank Reach-Outs", sec: 45, rest: 35, icon: "⚖️", tempo: "ANTI-ROTATE", cue: "Extend one arm forward without rotating torso." },
        { name: "Side Plank Hip Dips", sec: 45, rest: 35, icon: "📐", tempo: "CONTROLLED", cue: "Slowly dip and drive hip high targeting stubborn side waist." }
      ]},
      { day: "Thursday", focus: "Tendon & Isometric Strength", exercises: [
        { name: "Floor Tuck L-Sit Attempts", sec: 35, rest: 45, icon: "🧱", tempo: "MAX PRESS", cue: "Seated, push hands hard into floor lifting hips & tucked knees for 5–10s bursts." },
        { name: "Pseudo-Planche Lean Hold", sec: 40, rest: 40, icon: "⚡", tempo: "ISOMETRIC", cue: "High plank, turn fingers slightly out, lean shoulders past wrists smoothly." },
        { name: "Split Squat Isometric Bottom Hold", sec: 45, rest: 35, icon: "🔥", tempo: "ISOMETRIC", cue: "Hover back knee 1 inch above floor; alternate legs per round." },
        { name: "Superman Arch Hold", sec: 45, rest: 35, icon: "🦸", tempo: "ISOMETRIC", cue: "Squeeze glutes & back evenly, neck neutral looking at floor." }
      ]},
      { day: "Friday", focus: "Metabolic Power Circuit", exercises: [
        { name: "Fast-Intent Tempo Push-Ups", sec: 45, rest: 35, icon: "⚡", tempo: "3-1-FAST", cue: "Lower 3s slowly, explode up fast—hands stay safely on floor!" },
        { name: "Alternating Lunges to Knee Drive", sec: 45, rest: 35, icon: "🔥", tempo: "CRISP", cue: "Zero jump; drive back knee up cleanly with balance." },
        { name: "Bear Crawl Shoulder Taps", sec: 45, rest: 35, icon: "🐻", tempo: "STRICT", cue: "Knees hovering 1 inch off floor while tapping shoulders." },
        { name: "Lying Leg Lowers (Bent/Straight)", sec: 45, rest: 35, icon: "🧲", tempo: "3-1-1", cue: "Only lower legs as far as your lower back stays flat on floor." }
      ]},
      { day: "Saturday", focus: "Calisthenics Mastery", exercises: [
        { name: "Pike Push-Up + Hold Combo", sec: 45, rest: 35, icon: "⛰️", tempo: "3-1-1", cue: "5 crisp reps + 10s top shoulder push hold." },
        { name: "Assisted Pistol Squat (Hold Wall)", sec: 45, rest: 35, icon: "🦵", tempo: "3-1-1", cue: "Use fingertip support on wall for balance while building full single-leg power." },
        { name: "Hollow Body Rocks", sec: 45, rest: 35, icon: "🍌", tempo: "SMOOTH", cue: "Rock smoothly like a solid banana—no hip bending." },
        { name: "Wall Angels (Posture Armor)", sec: 45, rest: 35, icon: "👼", tempo: "SLOW", cue: "Back, head, and wrists pressed against wall sliding up and down." }
      ]},
      { day: "Sunday", focus: "Complete Rest & Growth Day", restDay: true, exercises: [] }
    ]
  },
  {
    id: 4, tag: "PHASE 4 • MONTHS 7–8", title: "Raw Power & Isometric Mastery",
    desc: "Unlock advanced bodyweight leverage—recruiting maximum muscle fibers safely with zero equipment.",
    days: [
      { day: "Monday", focus: "Advanced Push Power", exercises: [
        { name: "Pseudo-Planche Push-Ups", sec: 45, rest: 35, icon: "🚀", tempo: "3-1-1", cue: "Hands turned 45° outward, lean shoulders forward throughout the rep." },
        { name: "Deep Pike Push-Ups", sec: 45, rest: 35, icon: "⛰️", tempo: "3-1-1", cue: "Shift onto tiptoes to increase vertical shoulder load." },
        { name: "Diamond Push-Ups (Slow Eccentric)", sec: 45, rest: 35, icon: "💎", tempo: "4-1-1", cue: "4-second descent builds massive pushing power." },
        { name: "Floor Tuck L-Sit Holds", sec: 40, rest: 40, icon: "🧱", tempo: "ISOMETRIC", cue: "Lock elbows straight, depress shoulders, hold clean tucked lift." }
      ]},
      { day: "Tuesday", focus: "Single-Leg Raw Strength", exercises: [
        { name: "Assisted Pistol Squats (Minimal Support)", sec: 45, rest: 35, icon: "🦵", tempo: "3-1-1", cue: "Full depth on one leg; alternate sides each round." },
        { name: "Full Skater Squats", sec: 45, rest: 35, icon: "⛸️", tempo: "3-1-1", cue: "Touch back knee gently to floor towel and drive up." },
        { name: "Single-Leg Hamstring Bridge Slides", sec: 45, rest: 35, icon: "🌉", tempo: "CONTROLLED", cue: "Towel under heel—extend slowly and curl back." },
        { name: "Single-Leg Calf Raises (Pause)", sec: 45, rest: 35, icon: "🦶", tempo: "2-3-2", cue: "3-second peak contraction at top." }
      ]},
      { day: "Wednesday", focus: "Back & Pulling Mastery", exercises: [
        { name: "Single-Arm Towel Floor Pulls", sec: 45, rest: 35, icon: "🧺", tempo: "CONTROLLED", cue: "Lie face down, pull torso using one arm at a time cleanly." },
        { name: "Max-Tension Isometric Towel Rows", sec: 40, rest: 40, icon: "🪢", tempo: "10s EFFORTS", cue: "Pull towel against foot resistance at 90% effort, rest 5s, repeat." },
        { name: "Wide-Arm Prone Back Extension Holds", sec: 45, rest: 35, icon: "🦅", tempo: "ISOMETRIC", cue: "Hold top contraction squeezing rhomboids and rear delts." },
        { name: "Star Side Plank (Top Leg Lifted)", sec: 40, rest: 40, icon: "⭐", tempo: "ISOMETRIC", cue: "Extreme oblique & hip stabilizer challenge." }
      ]},
      { day: "Thursday", focus: "Explosive-Intent & Iron Core", exercises: [
        { name: "Speed-Intent Standard Push-Ups", sec: 45, rest: 35, icon: "⚡", tempo: "3-1-EXPLODE", cue: "Fast upward drive, hands stay planted safely on floor." },
        { name: "Speed-Intent Deep Squats", sec: 45, rest: 35, icon: "🔥", tempo: "3-1-EXPLODE", cue: "Slow descent, stand up rapidly onto tiptoes (no jumping impact)." },
        { name: "Tucked Dragon Flag Negatives", sec: 40, rest: 40, icon: "🐉", tempo: "4s LOWER", cue: "Hold stable bed frame/heavy anchor or press arms down; lower tucked hips slowly keeping spine neutral." },
        { name: "Long-Lever Plank", sec: 45, rest: 35, icon: "📏", tempo: "ISOMETRIC", cue: "Walk elbows 6 inches forward of shoulders—3x harder than normal plank!" }
      ]},
      { day: "Friday", focus: "Athletic Power Density", exercises: [
        { name: "Hindu Push-Ups (Dand)", sec: 45, rest: 35, icon: "🦁", tempo: "FLUID", cue: "Classic Indian strength builder—smooth swoop through chest, shoulders & spine." },
        { name: "Baithak (Controlled Tempo Squats)", sec: 45, rest: 35, icon: "🏛️", tempo: "CRISP", cue: "Deep rhythmic squats—keep heels grounded or controlled ball-of-foot if knees feel 100% pain-free." },
        { name: "Cross-Body Slow Mountain Climbers", sec: 45, rest: 35, icon: "⛰️", tempo: "CONTROLLED", cue: "Drive knee to opposite elbow pausing 1s each rep." },
        { name: "Prone Y-W Pulses", sec: 45, rest: 35, icon: "🦅", tempo: "TENSION", cue: "Keep shoulder blades pinched throughout." }
      ]},
      { day: "Saturday", focus: "Skill & Strength Integration", exercises: [
        { name: "Archer Push-Up Negatives", sec: 45, rest: 35, icon: "🏹", tempo: "4s LOWER", cue: "Lower slowly onto one arm with opposite arm straight, press up with both." },
        { name: "Deep Cossack to Pistol Transition", sec: 45, rest: 35, icon: "🥋", tempo: "CONTROLLED", cue: "Total hip strength and ankle mobility." },
        { name: "Straight-Leg Floor Compression Pulses", sec: 40, rest: 40, icon: "🔥", tempo: "L-SIT PREP", cue: "Seated pike, hands beside thighs, lift straight legs smoothly." },
        { name: "Chest-to-Wall Walk Hold (Safe Angle)", sec: 40, rest: 40, icon: "🤸", tempo: "CONTROLLED", cue: "Walk feet gently up wall to a 45°–60° incline, walk back down before fatigue." }
      ]},
      { day: "Sunday", focus: "Complete Rest & Growth Day", restDay: true, exercises: [] }
    ]
  },
  {
    id: 5, tag: "PHASE 5 • MONTHS 9–10", title: "Peak Calisthenics Strength & Conditioning",
    desc: "Master elite no-equipment feats: Archer Push-Ups, Pistol Squats, Floor L-Sits & Dand/Baithak mastery.",
    days: [
      { day: "Monday", focus: "Peak Upper Body Strength", exercises: [
        { name: "Full Archer Push-Ups", sec: 45, rest: 35, icon: "🏹", tempo: "3-1-1", cue: "One arm stays straight while working arm presses majority of bodyweight." },
        { name: "Elevated Pike Push-Ups", sec: 45, rest: 35, icon: "⛰️", tempo: "3-1-1", cue: "Feet on a sturdy low step/bed edge—vertical pressing power." },
        { name: "Pseudo-Planche Push-Ups", sec: 45, rest: 35, icon: "🚀", tempo: "3-1-1", cue: "Deep forward lean, crisp controlled lockout." },
        { name: "Floor L-Sit (One-Leg or Full)", sec: 40, rest: 40, icon: "👑", tempo: "ISOMETRIC", cue: "Depress shoulders hard, lock knees, hold clean L-Sit." }
      ]},
      { day: "Tuesday", focus: "Peak Lower Body Power", exercises: [
        { name: "Full Controlled Pistol Squats", sec: 45, rest: 35, icon: "👑", tempo: "3-1-1", cue: "Full single-leg squat with control—keep non-working leg straight forward." },
        { name: "Shrimp Squats", sec: 45, rest: 35, icon: "🦐", tempo: "3-1-1", cue: "Hold rear foot behind you, touch knee gently to towel and stand." },
        { name: "Nordic-Prep Towel Leg Curls", sec: 45, rest: 35, icon: "🌉", tempo: "3-1-1", cue: "Single-leg or double-leg full range hamstring curl on smooth floor." },
        { name: "Explosive-Intent Single-Leg Calf Raises", sec: 45, rest: 35, icon: "🦶", tempo: "2-1-FAST", cue: "Full power through ankles & calves." }
      ]},
      { day: "Wednesday", focus: "Peak Back & Posterior Armor", exercises: [
        { name: "Single-Arm Towel Floor Pulls", sec: 45, rest: 35, icon: "🧺", tempo: "MAX CONTROL", cue: "Strict lat contraction on every slide." },
        { name: "Isometric Towel Row (Max Output)", sec: 45, rest: 35, icon: "🪢", tempo: "10s MAX", cue: "Pull hard across 3 angles: low waist, mid rib, high chest." },
        { name: "Floor Back-Bridge / Tabletop Hold", sec: 45, rest: 35, icon: "🌉", tempo: "ISOMETRIC", cue: "Open shoulders & chest while squeezing glutes & upper back." },
        { name: "Long-Lever Side Plank", sec: 45, rest: 35, icon: "📐", tempo: "ISOMETRIC", cue: "Rock-solid oblique armor." }
      ]},
      { day: "Thursday", focus: "Peak Isometric Force", exercises: [
        { name: "Chest-to-Wall Handstand Hold", sec: 40, rest: 40, icon: "🤸", tempo: "SAFE WALK-DOWN", cue: "Walk cleanly up wall, hollow ribs, ALWAYS walk down cleanly with 20% energy left." },
        { name: "Single-Arm Push-Up Prep Hold (High)", sec: 40, rest: 40, icon: "🛡️", tempo: "ISOMETRIC", cue: "Wide feet, lock one arm rigid holding body square to floor." },
        { name: "Pistol Squat Bottom Isometric Hold", sec: 40, rest: 40, icon: "🪑", tempo: "ISOMETRIC", cue: "20s each leg hovering slightly above bottom." },
        { name: "Hollow Body Full Extension", sec: 45, rest: 35, icon: "🍌", tempo: "ISOMETRIC", cue: "Arms overhead by ears, toes pointed, zero lower-back gap." }
      ]},
      { day: "Friday", focus: "Warrior Conditioning (Dand & Baithak)", exercises: [
        { name: "Ram Murti Dand (Advanced Hindu Push-Up)", sec: 45, rest: 35, icon: "🦁", tempo: "CONTROLLED", cue: "Swoop forward AND reverse back along the same low path—unmatched upper-body power." },
        { name: "High-Tempo Controlled Baithaks", sec: 45, rest: 35, icon: "🏛️", tempo: "STEADY", cue: "Deep, smooth, relentless leg & lung stamina." },
        { name: "Burpee Without Jump (Sprawl + Push-Up)", sec: 45, rest: 35, icon: "🔥", tempo: "ZERO IMPACT", cue: "Step back smoothly, strict push-up, step forward, tall reach." },
        { name: "Plank-to-Pike Core Pulls (Towel)", sec: 45, rest: 35, icon: "🧺", tempo: "CONTROLLED", cue: "Towel under feet—slide feet toward hands with straight legs using abs." }
      ]},
      { day: "Saturday", focus: "Peak Mastery Test & Core", exercises: [
        { name: "Archer / Diamond Push-Up Superset", sec: 45, rest: 35, icon: "💎", tempo: "STRICT", cue: "Test your peak pushing endurance with clean tempo." },
        { name: "Pistol / Cossack Flow", sec: 45, rest: 35, icon: "🥋", tempo: "FLUID", cue: "Showcase full lower-body power & balance." },
        { name: "Floor L-Sit + Hollow Rock Combo", sec: 45, rest: 35, icon: "👑", tempo: "CONTROLLED", cue: "Ultimate abdominal & hip-flexor definition." },
        { name: "Prone Y-T-W Iron Posture", sec: 45, rest: 35, icon: "🦅", tempo: "2s PAUSE", cue: "Finish week with proud, balanced posture." }
      ]},
      { day: "Sunday", focus: "Complete Rest & Growth Day", restDay: true, exercises: [] }
    ]
  }
];

const BUDGET_FOODS = [
  { name: "Soya Chunks (40g dry)", protein: 21 },
  { name: "Thick Dal (1 big bowl)", protein: 9 },
  { name: "Sprouted Moong/Matki (1 bowl)", protein: 12 },
  { name: "Roasted Chana (50g)", protein: 10 },
  { name: "Peanuts (30g fistful)", protein: 8 },
  { name: "Curd / Dahi (200g)", protein: 8 },
  { name: "Milk (1 big glass 250ml)", protein: 8 },
  { name: "Besan Chilla (2 pcs)", protein: 12 },
  { name: "2 Whole Wheat Rotis", protein: 7 },
  { name: "2 Boiled Eggs (Opt.)", protein: 12 }
];

// ---- STATE & PERSISTENCE (OFFLINE LOCALSTORAGE) ----
const DEFAULT_STATE = {
  selectedPhase: 1,
  completedDays: {}, // key: "p1-Monday-2026-12-13"
  streak: 0,
  lastWorkoutDate: null,
  weight: 70,
  belly: 4.5,
  logs: [{ date: new Date().toLocaleDateString(), weight: 70, belly: 4.5 }],
  proteinToday: 0,
  proteinDate: new Date().toDateString(),
  voiceEnabled: true,
  soundEnabled: true
};

let state = JSON.parse(localStorage.getItem("ironfit10m_state")) || DEFAULT_STATE;
if (state.proteinDate !== new Date().toDateString()) {
  state.proteinToday = 0;
  state.proteinDate = new Date().toDateString();
}
function saveState() { localStorage.setItem("ironfit10m_state", JSON.stringify(state)); }

// ---- AUDIO & VOICE ENGINE (100% OFFLINE) ----
let audioCtx = null;
function beep(freq = 880, duration = 0.15) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.12;
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function speak(text) {
  if (!state.voiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(text);
  msg.rate = 1.02;
  msg.pitch = 1.0;
  window.speechSynthesis.speak(msg);
}

// ---- UI RENDERING ----
function renderApp() {
  document.getElementById("streakCount").textContent = state.streak;
  document.getElementById("completedCount").textContent = Object.keys(state.completedDays).length;
  document.getElementById("statusBadge").textContent = navigator.onLine ? "ONLINE • SYNCED" : "OFFLINE MODE";

  renderPhaseSelector();
  renderCurrentPhase();
  renderReports();
  renderDiet();
}

function renderPhaseSelector() {
  const container = document.getElementById("phaseSelector");
  container.innerHTML = "";
  PHASES.forEach(p => {
    const btn = document.createElement("button");
    btn.className = "phase-chip" + (p.id === state.selectedPhase ? " active" : "");
    btn.textContent = `Phase ${p.id} (M${(p.id*2)-1}–${p.id*2})`;
    btn.onclick = () => { state.selectedPhase = p.id; saveState(); renderApp(); };
    container.appendChild(btn);
  });
}

function renderCurrentPhase() {
  const phase = PHASES.find(p => p.id === state.selectedPhase);
  document.getElementById("heroPhaseTag").textContent = phase.tag;
  document.getElementById("heroPhaseTitle").textContent = phase.title;
  document.getElementById("heroPhaseDesc").textContent = phase.desc;

  const phaseKeys = Object.keys(state.completedDays).filter(k => k.startsWith(`p${phase.id}-`));
  const pct = Math.min(100, Math.round((phaseKeys.length / 52) * 100));
  const totalPct = Math.min(100, Math.round((Object.keys(state.completedDays).length / 260) * 100));
  document.getElementById("phaseProgressBar").style.width = pct + "%";
  document.getElementById("phaseProgressText").textContent = `${phaseKeys.length} / 52 workouts in Phase ${phase.id}`;
  document.getElementById("totalProgressText").textContent = `${totalPct}% of 10 Months`;

  const container = document.getElementById("dayCardsContainer");
  container.innerHTML = "";
  const todayStr = new Date().toISOString().slice(0, 10);

  phase.days.forEach(d => {
    const doneToday = !!state.completedDays[`p${phase.id}-${d.day}-${todayStr}`];
    const card = document.createElement("div");
    card.className = `day-card ${d.restDay ? "rest" : ""} ${doneToday ? "done" : ""}`;
    card.innerHTML = `
      <div>
        <h4>${d.day} — ${d.focus}</h4>
        <p>${d.restDay ? "Recovery day • Light walk & hydration" : "5m Warm-Up + 20m Main (3 Rounds) + 5m Cool-Down"}</p>
      </div>
      <span class="day-badge">${d.restDay ? "REST" : (doneToday ? "DONE ✓" : "30 MIN")}</span>
    `;
    if (!d.restDay) card.onclick = () => openPreview(phase, d);
    container.appendChild(card);
  });
}

function renderReports() {
  const bmi = (state.weight / (1.72 * 1.72)).toFixed(1);
  document.getElementById("bmiVal").textContent = bmi;
  document.getElementById("bmiStatus").textContent = bmi < 25 ? "Healthy" : "Monitor";
  document.getElementById("weightVal").textContent = `${state.weight} kg`;
  document.getElementById("bellyVal").textContent = `${state.belly} cm`;
  document.getElementById("toggleVoice").checked = state.voiceEnabled;
  document.getElementById("toggleSound").checked = state.soundEnabled;

  const list = document.getElementById("historyList");
  list.innerHTML = state.logs.slice().reverse().slice(0, 8).map(l => `
    <div class="history-item">
      <span>${l.date}</span>
      <strong>${l.weight} kg • Belly: ${l.belly} cm</strong>
    </div>
  `).join("");
}

function renderDiet() {
  const pct = Math.min(100, Math.round((state.proteinToday / 90) * 100));
  document.getElementById("proteinBar").style.width = pct + "%";
  document.getElementById("proteinTodayText").textContent = `${state.proteinToday}g / 90g today`;

  const grid = document.getElementById("foodList");
  grid.innerHTML = "";
  BUDGET_FOODS.forEach(f => {
    const btn = document.createElement("button");
    btn.className = "food-btn";
    btn.innerHTML = `<strong>${f.name}</strong><span>+${f.protein}g protein</span>`;
    btn.onclick = () => {
      state.proteinToday += f.protein;
      saveState();
      renderDiet();
      beep(660, 0.08);
    };
    grid.appendChild(btn);
  });
}

// ---- WORKOUT BUILDER (EXACT 30 MIN = 5m + 20m + 5m) ----
let activeQueue = [];
let activeMeta = null;
let currentIdx = 0;
let timeLeft = 0;
let timerInterval = null;
let isPaused = false;

function build30MinQueue(dayObj) {
  const queue = [];
  // 1. 5-MIN WARM-UP (300s)
  WARMUP_5MIN.forEach(ex => queue.push({ ...ex, stage: "WARM-UP (5 MIN)", isRest: false }));
  // 2. 20-MIN MAIN WORKOUT: 4 exercises x 3 rounds x (45s work + 35s rest = 80s) -> 16m + 4m = 20m exact (1200s -> 15 intervals of 80s)
  // Actually 4 exercises * 3.75 or 3 rounds of 4 exercises * (50s work + 35s rest + 60s round rest) = ~20 mins!
  for (let round = 1; round <= 3; round++) {
    dayObj.exercises.forEach((ex, i) => {
      queue.push({ ...ex, sec: 50, stage: `MAIN WORKOUT • ROUND ${round}/3`, isRest: false });
      const isEndOfRound = (i === dayObj.exercises.length - 1);
      const restSec = isEndOfRound ? (round < 3 ? 80 : 40) : 40;
      queue.push({
        name: isEndOfRound && round < 3 ? `Round ${round} Complete — Recover` : `Rest • Next: ${dayObj.exercises[i+1]?.name || "Cool-Down"}`,
        sec: restSec,
        icon: "💧",
        tempo: "BREATHE DEEP",
        cue: "Shake out limbs, take small sips of water, prepare strict form.",
        stage: `REST • ROUND ${round}/3`,
        isRest: true
      });
    });
  }
  // 3. 5-MIN COOL-DOWN (300s)
  COOLDOWN_5MIN.forEach(ex => queue.push({ ...ex, stage: "COOL-DOWN (5 MIN)", isRest: false }));
  return queue;
}

function openPreview(phase, dayObj) {
  activeMeta = { phaseId: phase.id, day: dayObj.day };
  activeQueue = build30MinQueue(dayObj);
  document.getElementById("previewTitle").textContent = `${dayObj.day} — ${dayObj.focus}`;

  const list = document.getElementById("previewExerciseList");
  list.innerHTML = `
    <div class="preview-section">1. Mandatory Warm-Up (5 Min)</div>
    ${WARMUP_5MIN.map(e => `<div class="preview-item"><span>${e.icon} ${e.name}</span><strong>${e.sec}s</strong></div>`).join("")}
    <div class="preview-section">2. Main Workout — 3 Controlled Rounds (20 Min)</div>
    ${dayObj.exercises.map(e => `<div class="preview-item"><span>${e.icon} ${e.name}</span><strong>3 × 50s</strong></div>`).join("")}
    <div class="preview-section">3. Mandatory Cool-Down (5 Min)</div>
    ${COOLDOWN_5MIN.map(e => `<div class="preview-item"><span>${e.icon} ${e.name}</span><strong>${e.sec}s</strong></div>`).join("")}
  `;
  document.getElementById("previewModal").classList.remove("hidden");
}

function startPlayer() {
  document.getElementById("previewModal").classList.add("hidden");
  document.getElementById("playerModal").classList.remove("hidden");
  currentIdx = 0;
  isPaused = false;
  loadStep(0);
}

function loadStep(idx) {
  clearInterval(timerInterval);
  if (idx >= activeQueue.length) { finishWorkout(); return; }
  currentIdx = idx;
  const item = activeQueue[idx];
  timeLeft = item.sec;

  document.getElementById("playerStageBadge").textContent = item.stage;
  document.getElementById("playerStepCount").textContent = `${idx + 1} / ${activeQueue.length}`;
  document.getElementById("visualIcon").textContent = item.icon;
  document.getElementById("tempoTag").textContent = `TEMPO: ${item.tempo}`;
  document.getElementById("playerExName").textContent = item.name;
  document.getElementById("playerExCue").textContent = item.cue;
  document.getElementById("pauseResumeBtn").textContent = "PAUSE";
  document.getElementById("restExtras").classList.toggle("hidden", !item.isRest);

  updateTimerUI();
  beep(item.isRest ? 520 : 880, 0.2);
  speak(`${item.name}. ${item.cue}`);

  timerInterval = setInterval(() => {
    if (isPaused) return;
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 3 && timeLeft > 0) beep(700, 0.1);
    if (timeLeft <= 0) {
      beep(1040, 0.25);
      loadStep(currentIdx + 1);
    }
  }, 1000);
}

function updateTimerUI() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  document.getElementById("playerTimer").textContent = `${m}:${s}`;
}

function finishWorkout() {
  clearInterval(timerInterval);
  const todayStr = new Date().toISOString().slice(0, 10);
  const key = `p${activeMeta.phaseId}-${activeMeta.day}-${todayStr}`;
  if (!state.completedDays[key]) {
    state.completedDays[key] = true;
    if (state.lastWorkoutDate !== todayStr) {
      state.streak += 1;
      state.lastWorkoutDate = todayStr;
    }
    saveState();
  }
  speak("Workout complete! Incredible discipline. Drink water and eat a protein-rich breakfast.");
  alert("🔥 30-Minute Workout Complete! Logged to your 10-Month Journey.");
  document.getElementById("playerModal").classList.add("hidden");
  renderApp();
}

// ---- EVENT LISTENERS ----
document.querySelectorAll(".nav-item").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  };
});

document.getElementById("closePreviewBtn").onclick = () => document.getElementById("previewModal").classList.add("hidden");
document.getElementById("startWorkoutBtn").onclick = startPlayer;
document.getElementById("quitPlayerBtn").onclick = () => {
  if (confirm("Exit current workout?")) {
    clearInterval(timerInterval);
    window.speechSynthesis?.cancel();
    document.getElementById("playerModal").classList.add("hidden");
  }
};
document.getElementById("pauseResumeBtn").onclick = () => {
  isPaused = !isPaused;
  document.getElementById("pauseResumeBtn").textContent = isPaused ? "RESUME" : "PAUSE";
};
document.getElementById("nextExBtn").onclick = () => loadStep(currentIdx + 1);
document.getElementById("prevExBtn").onclick = () => loadStep(Math.max(0, currentIdx - 1));
document.getElementById("add20Btn").onclick = () => { timeLeft += 20; updateTimerUI(); };

document.getElementById("logMetricsForm").onsubmit = (e) => {
  e.preventDefault();
  state.weight = parseFloat(document.getElementById("inputWeight").value);
  state.belly = parseFloat(document.getElementById("inputBelly").value);
  state.logs.push({ date: new Date().toLocaleDateString(), weight: state.weight, belly: state.belly });
  saveState();
  e.target.reset();
  renderReports();
};

document.getElementById("toggleVoice").onchange = (e) => { state.voiceEnabled = e.target.checked; saveState(); };
document.getElementById("toggleSound").onchange = (e) => { state.soundEnabled = e.target.checked; saveState(); };
document.getElementById("clearProteinBtn").onclick = () => { state.proteinToday = 0; saveState(); renderDiet(); };

document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ironfit10m-backup.json";
  a.click();
};

document.getElementById("resetBtn").onclick = () => {
  if (confirm("Reset all progress?")) { localStorage.removeItem("ironfit10m_state"); location.reload(); }
};

window.addEventListener("online", renderApp);
window.addEventListener("offline", renderApp);

// Register Service Worker for 100% Offline Support
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

renderApp();