// English text for everything in content.js and closeup.js. Pose ids must match POSES.
// {R} / {L} in a cue become "right" / "left", and are swapped on the mirrored (left-lead) step.
export const BACK = {
  normal: 'The natural curve of the back, with no extra emphasis',
  hero: 'A long, active spine: pelvis untucked, soft lumbar curve without compressing the vertebrae, ribs full and lifted',
  taco: 'Rounded back and tucked pelvis; a C shape, only done with control',
  halo: 'A circular bow of the ribs: side bend or twist around the axis of the spine',
};
export const TERMS = [
  ['Dig-Drag', 'Weight on the forefoot (toe pads and ball of the foot), heel light, toes slightly bent. Dig: press the forefoot down and forward. Drag: an isometric pull back and up, without sliding. This switches on the hamstrings and glutes.'],
  ['Seed Hand', 'Center of the palm slightly hollow, the bases of the thumb and little finger drawing softly toward each other; the index fingertip meets the thumb, and the middle, ring and little fingers curl progressively more. Soft, never clenched into a fist. Muscle details are in the Palm/Sole tab.'],
  ['Dome Hand', 'Back of the hand softly domed, heel of the hand engaged; weight even across the finger pads, knuckles and heel of the hand.'],
  ['Bright Hand', 'It appears next to Dome Hand in the video summary; no separate official definition was found. Here it is treated as an active Dome Hand.'],
  ['Globe Hands', 'Arms forward, then elbows bent until the fingertips meet; the outer elbows stay high.'],
  ['Ecstasy Arms', 'Elbows parallel and pointing forward (like a headstand base), at least as high as the wrists.'],
  ['Collar Blades', 'Collarbones and shoulder blades wide and lifted together, not rounded forward and down.'],
  ['Radiant Heart', 'The ribcage expands like a balloon from the center, becoming open and light to the front, sides, back and top.'],
  ['Head and neck', 'A gentle curve at the back of the neck; head back and up, chin slightly lifted and throat open. Gaze at the horizon, jaw relaxed.'],
  ['Taco hand / foot', 'A working interpretation: a cupped, gathered shape. No separate definition was found in the official sources checked.'],
  ['Hero Foot', 'A working interpretation: more weight on the ball of the foot, arches active, toes long and alive without gripping. Muscle details are in the Palm/Sole tab.'],
  ['Hero Back', 'A long, supported spine with full ribs, without collapsing into the hollow of the lower back.'],
];
export const MUSCLES = {
  gmax: 'Gluteus maximus', gmed: 'Gluteus medius', quad: 'Quadriceps', ham: 'Hamstrings', add: 'Adductors', calf: 'Calf (gastroc/soleus)', tib: 'Tibialis anterior',
  foot: 'Sole muscles / plantar fascia', erec: 'Erector spinae', mult: 'Multifidus', obl: 'Obliques', serr: 'Serratus anterior', lat: 'Latissimus',
  trap: 'Trapezius', pec: 'Pectorals', delt: 'Deltoid', tri: 'Triceps', bic: 'Biceps', fore: 'Forearm', cuff: 'Rotator cuff',
  rect: 'Rectus abdominis', tva: 'Transverse abs (TvA)', pelv: 'Pelvic floor', diaph: 'Diaphragm',
};
export const BANDS = ['Mula bandha (root)', 'Uddiyana bandha (diaphragm)', 'Open throat, long neck', 'Maha bandha (all together)'];
export const SECTIONS = {
  warm: 'Warm-up & activation', A: 'Cycle A: leg stability', B: 'Cycle B: side balance', peak: 'Peak: core & inversion', cool: 'Cool-down & integration',
};
export const SAFETY = 'Wrist safety: with a straight arm under the shoulder, the wrist bends to nearly 90°, which is the end of its range for many people. Stop if you feel pain, tingling or numbness. Alternatives: forearms on the floor, weight on closed fists, or a folded towel or wedge under the heel of the hand. In Warrior 3 and the balances, use a wall if you need it.';

const kneel = 'Toes tucked, kneeling';
const both = (v) => ({ R: v, L: v });
export const POSES = {
  wristPrep: {
    cues: ['Kneel with the elbows in front of the body; circle the wrists slowly in both directions.', 'Curl the fingers softly into Seed Hand, then release again.', 'Do this warm-up before putting any weight on your hands. Sharp pain or numbness means stop.'],
    hand: both('Free: in front of the body, slow wrist circles, soft fingers'), foot: both(kneel) },
  levelOne: {
    cues: ['Reach the arms long and straight forward, shoulder-width apart, palms facing each other, Seed Hand.', 'Do not lock the elbows, but do not bend them or draw them back either.', 'Collarbones and shoulder blades wide and lifted; radiant heart.'],
    hand: both('Free: reaching forward, Seed Hand, palm facing in'), foot: both(kneel) },
  globeHands: {
    cues: ['Reach the arms forward, then bend the elbows until the fingertips meet.', 'Keep the elbows high and wide, as if embracing a ball.', 'Fingers softly curled; even tone through the forearms and upper arms.'],
    hand: both('Free: cupped around a ball, fingertips facing the other hand'), foot: both(kneel) },
  seedKata: {
    cues: ['On all fours, Dome Hands under the shoulders, arms straight without locking the elbows, toes tucked on the floor.', 'Inhale: hips back and up (Bloom), ribcage full. Exhale: lift the knees 2 cm off the floor (Hovering Cat).', '5 gentle pulses while hovering.'],
    hand: both('Support: Dome Hand, heel of the hand active and fingers slightly bent'), foot: both('Toes tucked, heel lifted, knee hovering') },
  crouchingCat: {
    cues: ['Neither a round cat nor a flat-backed Downward Dog: the spine makes one continuous S-shaped wave.', 'Pelvis untucked, glutes blooming, knees deeply bent and springy, heels lifted.', 'Dome Hands, arms almost straight (not locked), pushing the floor forward and up; collarbones and shoulder blades wide and lifted.'],
    hand: both('Support: Dome Hand, long arm pushing forward and up, weight even across finger pads, knuckles and heel of the hand'), foot: both('On the ball of the foot, heel lifted (plantarflexion), knee bent, pointing forward or slightly out') },
  catWave: {
    cues: ['With each exhale, press through the forefeet and wave the body forward into a soft plank (knees bent).', 'Inhale to return; 8 continuous wave-like rounds.'],
    hand: both('Support: Dome Hand, shoulder over wrist'), foot: both('On the ball of the foot, heel lifted, knee bent') },
  sphinxArms: {
    cues: ['On all fours on your forearms: knees under the hips, elbows shoulder-width and slightly ahead of the shoulders, forearms parallel on the mat.', 'Seed Hands with the thumbs up; the little-finger edge rests on the mat.', 'Press the forearms into the mat and draw them toward the knees without sliding.', 'Pelvis untucked and lifted, ribs full and softly moving down and forward, long neck, gaze slightly ahead of the hands.'],
    hand: both('Support: whole forearm and edge of the Seed Hand on the mat, thumb up'), foot: both(kneel) },
  icePicks: {
    cues: ['From Sphinx Arms, lift the elbows a few centimetres off the mat; hands, knees and toes stay down.', 'Dig the Seed fists into the mat like the tips of ice picks and draw them toward the knees.', 'Keep the elbows shoulder-width, not flaring out; shoulder blades wide.', 'Pelvis untucked and lifted, heart forward, gaze forward and slightly down.'],
    hand: both('Support: only the edge of the Seed Hand, elbow slightly above the mat'), foot: both(kneel) },
  serviceArms: {
    cues: ['Kneel with the elbows slightly in front of the ribs, bent about 90°, palms up with soft fingers.', 'Shoulder blades spread wide, upper ribs lifted.'],
    hand: both('Free: palm up, soft fingers, elbow forward'), foot: both('Toes tucked on the floor, kneeling') },
  ecstasyArms: {
    cues: ['Elbows shoulder-width, pointing forward and up (as in a headstand base), at least as high as the wrists.', 'Hands lightly behind the head without pulling the head forward; press the back of the head gently back and up.', 'Collarbones and shoulder blades wide and lifted; do not let the elbows drift back.'],
    hand: both('Free: behind the head, Seed Hand, palm toward the head; elbow forward and up'), foot: both('Toes tucked on the floor') },
  springStep: {
    cues: ['As you exhale, silently step the {R} foot beside the {R} hand (low lunge, back knee bent and active).', 'Pelvis untucked, no tucking.'],
    hand: { R: 'Support: Dome Hand, inside the foot', L: 'Support: Dome Hand' }, foot: { R: 'Sole flat on the floor, toes slightly out, knee bent', L: 'On the ball of the foot, heel lifted, back knee bent and hovering' } },
  lowBowLunge: {
    cues: ['Hands in Seed or Service shape, reaching up and forward.', 'Press the front heel firmly into the floor and draw it back (Dig & Drag) to switch on the back chain.', 'Hold for 3 deep breaths.'],
    hand: both('Free: elbow bent, palm up, dome-shaped'), foot: { R: 'Sole flat; heel digs and drags back, knee over ankle', L: 'On the ball of the foot, heel lifted, knee bent and active' } },
  twistedCatLunge: {
    cues: ['Place the {L} Dome Hand on the floor; reach the {R} hand to the ceiling, then behind the head (Ecstasy Hand).', 'Fill the lower ribs on the inhale and deepen the twist on the exhale; keep the lumbar curve.'],
    hand: { R: 'Free: to the ceiling, Seed Hand (fingers softly curled), palm forward', L: 'Support: Dome Hand under the shoulder' }, foot: { R: 'Sole flat, knee out and bent', L: 'On the ball of the foot, heel lifted, back knee active' } },
  risingBow: {
    cues: ['Lift the torso strongly up off the hips; both knees bent and springy, pelvis untucked.', 'Arms diagonally forward and up. 5 small, powerful pulses.'],
    hand: both('Free: diagonally up and forward, Seed Hand'), foot: { R: 'Sole flat, knee bent', L: 'On the ball of the foot, heel lifted, knee bent' } },
  wideStance: {
    cues: ['From High Lunge, turn the back foot 45°; knees bent.', 'Weight on the outer edges of the feet. Wing arms: elbows about 90°, slightly in front of the body and wide apart, Seed Hand.'],
    hand: both('Free: Wing, elbow 90° and forward, palm forward, Seed Hand'), foot: { R: 'Sole flat, toes forward, knee over ankle', L: 'Sole flat, turned out 45°, knee in line with toes' } },
  sideBow: {
    cues: ['Front hand on the thigh (or in the air), back hand in a long arc overhead.', 'Open the side waist and lift the lower ribs so the weight does not sink into the lower back. Hold for 3 breaths.', 'Keep the top elbow facing forward, not flaring out, so the back of the body does not close.'],
    hand: { R: 'Free: on the thigh or beside the leg', L: 'Free: arc overhead, elbow facing forward, Seed Hand' }, foot: { R: 'Sole flat, knee bent', L: 'Sole flat, turned out 45°' } },
  infinityBalance: {
    cues: ['Weight on the front ({R}) leg; {R} Dome Hand on the floor (or a block), {L} leg lifted with the knee bent and the sole active.', 'Chest fully open and facing sideways. Isometric hold of 5 seconds.'],
    hand: { R: 'Support: Dome Hand on the floor or a block', L: 'Free: to the ceiling, Seed Hand' }, foot: { R: 'Sole flat, soft knee', L: 'In the air: knee bent, sole active (plantar)' } },
  hopWide: {
    cues: ['A small, soft hop with the bent knees turned out (mat width); let the fascia absorb the landing.'],
    hand: both('Support: Dome Hand'), foot: both('On the ball of the foot, knee turned out') },
  hopNarrow: {
    cues: ['Knees and feet in; land silently and springy.'],
    hand: both('Support: Dome Hand'), foot: both('On the ball of the foot, knee in') },
  sidePlankBow: {
    cues: ['Put your weight on the {L} hand and the outer edge of the {L} foot; lift the hips strongly to the ceiling (Side Bow).', 'The {R} arm arcs overhead. Challenge: lower the hips toward the floor and pump 3 times.'],
    hand: { R: 'Free: arc overhead', L: 'Support: Dome Hand, fingers forward' }, foot: { R: 'Sole flat in front of the other foot (kickstand)', L: 'Outer edge of the foot (knife edge), ankle firm' } },
  blueMoonPrep: {
    cues: ['Heels lifted, hips above the shoulders (knees still bent!).', '3 to 5 small, controlled hops (L-hop), keeping the lumbar curve and full ribs.'],
    hand: both('Support: Dome Hand, straight arm under the shoulder'), foot: both('On the ball of the foot, heel lifted, soft knee') },
  humbleCat: {
    cues: ['Knees mat-width, chest sinking between the arms toward the floor; do not let the lower back flatten (hips up and back).', '5 slow, deep breaths into the back ribs.'],
    hand: both('Support: Dome Hand, far from the body'), foot: both('Toes tucked, knee out') },
  gluteBridge: {
    cues: ['Lie on your back; with each inhale, press through the heels to lift the pelvis (without tensing the neck or jaw).', 'Lower slowly on the exhale; 4 very gentle rounds.'],
    hand: both('Support: palm on the floor beside the body'), foot: both('Sole flat, heel close to the hips') },
  twistRest: {
    cues: ['Let the bent knees fall together to one side; shoulders stay on the floor.'],
    hand: both('Free: on the floor, palm up (T)'), foot: { R: 'Knee and shin resting on the floor, ankle relaxed', L: 'Resting on the other leg, ankle relaxed' } },
  savasana: {
    cues: ['Lie down for 2 to 3 minutes; a small pillow or block under the knees keeps the natural curve of the lower back.'],
    hand: both('Palm up, soft fingers'), foot: both('Heel on the floor, toes falling out (gentle dorsiflexion)') },
  seedPower: {
    cues: ['Stand in Earth Pose. Arms forward, shoulder-width apart, palms facing each other.', 'Curl the fingers softly inward (Seed Hand): not a tight fist, not fully open. This shape switches on the forearm, biceps, triceps, deltoid and rotator cuff evenly.', 'Collarbones wide and lifted, radiant heart, hips back and up. Open the chest more with each inhale, and on each exhale send a small pulse out from the center.'],
    hand: both('Free: forward, precise Seed Hand, fingers softly curled, full tone through the whole arm and shoulder'), foot: both('Weight balanced, forefoot active (Dig-Drag)') },
  warrior1: {
    cues: ['Front leg bent (knee over the ankle or slightly behind it), back leg strong and long with the heel on the floor or slightly raised.', 'Pelvis untucked (hips back and up), radiant heart, arms up with Seed Hand. Softly curled fingers switch on the whole chain from arm to shoulder to serratus.', 'Gaze forward or slightly up. Small pulses from the heart out to the fingers and down to the roots.'],
    hand: both('Free: up, Seed Hand, palm facing in or forward'), foot: { R: 'Whole sole down, knee bent, weight on heel and forefoot', L: 'Heel reaching down, toes slightly out, calf active' } },
  warrior2: {
    cues: ['Wide stance, front knee at 90°, back leg straight and active. Open pelvis, hips back and up.', 'Arms horizontal (Horizon) with Seed Hand. Softly curled fingers keep the tone even through the deltoid, rotator cuff, forearm and serratus.', 'Gaze over the front fingers. Radiant heart, chest open to the sides.'],
    hand: both('Free: horizontal, Seed Hand, palm down or slightly forward'), foot: { R: 'Whole sole down, knee over ankle or slightly behind it', L: 'Heel firm, toes slightly out, calf long' } },
  warrior3: {
    cues: ['Stand on one leg, torso roughly parallel to the floor or a little higher, back leg long and active.', 'Arms forward with a precise Seed Hand. This switches on the whole front and back chain of the shoulder and arm, and stretches the arm fascia from fingertips to shoulder blade.', 'Hips square, radiant heart, gaze to the floor or slightly ahead. Balance from the roots and the center.'],
    hand: both('Free: forward, Seed Hand, full tone through arm and shoulder'), foot: { R: 'Strong standing leg, weight over the whole sole with an active forefoot', L: 'Extended back, ankle flexed or pointed with control' } },
  pigeon: {
    cues: ['Front leg bent on the floor (shin roughly parallel or at an angle), back leg long and active, on the toes or the knee.', 'Hips as square as possible, back and up; radiant heart. Dome Hands on the floor on both sides for active support.', 'This pose deeply opens the hip fascia, hip flexors, glutes and back chain. Work with gentle pulses.'],
    hand: both('Support: Dome Hand on the floor, beside the body'), foot: { R: 'Bent, shin on the floor, toes slightly flexed', L: 'Extended back, active, top of the foot on the floor' } },
  spiralLunge: {
    cues: ['A deep lunge with a twist of the spine and arms. One arm up and back, the other forward or down.', 'Seed Hand on both sides to switch on the whole chain. This move stretches the side, spiral and front-to-back fascia at once.', 'Keep the radiant heart, hips back, breathe deeply into the twist.'],
    hand: { R: 'Free: up and back with Seed Hand', L: 'Free: forward or down with Seed Hand' }, foot: { R: 'Whole sole down, knee bent', L: 'Extended, active' } },
};

// Palm / sole atlas: id -> [name, action, correction]. Text before ':' in a name is used on the chip.
export const CLOSE = {
  hand: {
    ten: ['Superficial thenar: short abductor and flexor of the thumb', 'They form the mound at the base of the thumb and move the thumb forward and out.', 'Rest the thumb softly against the side of the index finger, without pressing hard.'],
    hyp: ['Hypothenar: short abductor and flexor of the little finger', 'They bring the outer edge of the palm to life.', 'Draw the base of the little finger gently toward the base of the thumb.'],
    lum: ['Lumbricals', 'They bend the knuckle joint and straighten the two joints beyond it: the finger bridge.', 'Feel the lift from the base of the fingers and keep the fingertips long.'],
    ten_t: ['Finger flexor tendons (from the forearm)', 'They curl the fingers; only the FDP bends the fingertip.', 'Keep the fingertips awake, but do not make a fist.'],
    opp: ['Thumb opposer', 'Turns the thumb metacarpal toward the center and hollows the palm.', 'Wrap the base of the thumb around the center of the hand.'],
    opm: ['Little-finger opposer', 'Brings the little-finger edge forward to form the other side of the hollow.', 'Let both edges of the palm come together like a bowl.'],
    add: ['Thumb adductor', 'Pulls the thumb into the palm.', 'Gently; gripping closes the hollow.'],
    int: ['Interossei', 'They keep the spacing and alignment of the fingers.', 'Leave a small, even space between the fingers.'],
  },
  foot: {
    abh: ['Big-toe abductor', 'Supports the inner edge and the long arch.', 'Big toe long and straight, inner arch lifted.'],
    fdb: ['Short toe flexor', 'Firms the center of the arch and bends toes 2 to 5.', 'Toe pads active; toes do not grip.'],
    adm: ['Little-toe abductor', 'The column of the outer edge of the foot.', 'Feel the little-toe mound on the floor.'],
    qp: ['Quadratus plantae', 'Corrects the line of pull of the long flexor tendon.', 'One straight pull from heel to toes.'],
    lum: ['Foot lumbricals', 'Base of the toe bent, tip extended.', 'Keep the toes long.'],
    fhb: ['Short big-toe flexor', 'Presses the mound under the big toe into the floor.', 'Press from the big-toe mound without curling its tip.'],
    adh: ['Big-toe adductor (two heads)', 'Supports the transverse arch under the ball of the foot.', 'Ball of the foot wide, the center behind it slightly lifted.'],
    fdm: ['Short little-toe flexor', 'Switches on the outer mound.', 'Soft, continuous contact.'],
    int: ['Foot interossei', 'They hold the bones of the foot together.', 'Toes calmly spaced.'],
    sling: ['Arch sling (calf tendons)', 'Two crossing tendons that lift the arch from the calf.', 'Balance the ankle from both sides.'],
  },
};
export const CLOSE_LEVELS = ['Light', 'Medium', 'High'];
export const CLOSE_INFO = {
  hand: ['Seed Hand', ['Center of the palm slightly hollow; the bases of the thumb and little finger drawing softly together.', 'The index fingertip meets the thumb; the other three fingers curl progressively more, soft and never clenched.', 'Fingertips awake; tone from all sides, from the hand to the forearm and shoulder blade.']],
  foot: ['Hero Foot', ['More weight on the ball of the foot (mounds and toe pads), not sinking into the heel.', 'Long and transverse arches active; toes long, not gripping.', 'If the sole cramps, release and rebuild more lightly.']],
};
