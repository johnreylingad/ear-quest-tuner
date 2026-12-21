/* Ear Quest Library: chapters you read.
   Part: {p:title, sub, kind:'time'|'topic', ch:[chapter]}
   Chapter: {id, t, wk:[from,to] (timeline only), s:[section], qs:[3 questions, o[0] is right]}
   Section: {h, x (paragraphs split by blank line, lines starting "- " are a list, **bold**), fig, snd:[...], go:{l,to}}
   Extra figs: staff {clef,key,ts,n:['C4:q','|','r:h'],lab}, chords {cs:[...]}, table {head,rows}, strum {pat:'D-DU-UDU'}, circle, tab {lines}
   Extra snd: {l, chord:'A'} and {l, notes, durs:[beats], bpm} */
window.BOOK=[
/* =================== TIMELINE =================== */
{p:'Part 1: Grade 1',sub:'Weeks 1 to 13. Your first chords and songs.',kind:'time',ch:[
{id:'t01',wk:[1,2],t:'Meet your guitar',s:[
 {h:'The parts',x:'The **body** is the big hollow part. The **neck** is the long arm, and the flat strip on top of it is the **fretboard**. The metal bars across it are **frets**. At the end is the **headstock** with the **tuning pegs**.\n\nThe white strip where the strings leave the headstock is the **nut**. Strings ring between the nut and the **bridge** on the body.'},
 {h:'Strings are counted from thin to thick',x:'The thinnest string is **string 1** and the thickest is **string 6**. That sounds backwards, but it is how every teacher and every chord chart counts them.\n\nFrom thick to thin the strings are **E A D G B E**. A handy way to remember it: **E**ddie **A**te **D**ynamite, **G**ood **B**ye **E**ddie.',
  fig:{fig:'fret',frets:5,lab:'open'},snd:[{l:'All six, thick to thin',notes:[40,45,50,55,59,64],how:'seq',tim:'guitar'}]},
 {h:'Sitting and holding',x:'Sit up straight with the guitar body on your right leg (if you play right-handed). The neck points slightly up, not down to the floor.\n\n- Your picking forearm rests on the top edge of the body.\n- Your fretting thumb sits behind the neck, roughly behind your middle finger.\n- Relax your shoulders. Tension is the number one thing that slows beginners down.'},
 {h:'Pressing a note',x:'Press with the very tip of your finger, just **behind** the fret wire, not on top of it. Close to the wire needs less pressure and buzzes less.\n\nSore fingertips are normal for the first two or three weeks. Short daily sessions are better than one long one while they toughen up.',
  fig:{fig:'fret',frets:5,marks:[[1,1,'1'],[1,3,'3']]}}],
 qs:[{q:'Which string is called string 1?',o:['The thinnest one','The thickest one','The middle one'],why:'Strings are counted from thin (1) to thick (6).'},
  {q:'Where should your fingertip press?',o:['Just behind the fret wire','Right on top of the fret wire','In the middle between two frets'],why:'Just behind the wire gives a clean note with the least effort.'},
  {q:'The open strings from thick to thin are...',o:['E A D G B E','E B G D A E','A B C D E F'],why:'Eddie Ate Dynamite, Good Bye Eddie.'}]},

{id:'t02',wk:[2,2],t:'Tuning, and why it matters',s:[
 {h:'Out of tune sounds wrong even when you play right',x:'Strings stretch and slip all the time, so you tune **every time** you pick up the guitar. A beginner who plays a perfect chord on an out-of-tune guitar will think they made a mistake.'},
 {h:'Tighter means higher',x:'Turning a peg tightens or loosens its string. Tighter is higher, looser is lower.\n\nAlways **tune up to a note**. If you are too high, go a little below and come back up. The string holds its pitch better that way.'},
 {h:'Tuning by ear in this app',x:'The Tuner tool plays each string\'s correct note. Play the reference, then your string, and listen for the "wobble". When two notes are close but not equal, you hear a slow wah-wah-wah beating. Turn slowly until the wobble disappears.',
  snd:[{l:'Low E reference',notes:[40],how:'seq',tim:'guitar'},{l:'A reference',notes:[45],how:'seq',tim:'guitar'}],go:{l:'Open the tuner',to:'tuner'}},
 {h:'Tuning with the mic',x:'The mic tuner page listens to your string and shows a needle. Needle left means flat (too low), needle right means sharp (too high), and green in the middle means in tune.',go:{l:'Open the mic tuner',to:'mictuner'}}],
 qs:[{q:'Tightening a string makes it...',o:['Higher','Lower','Louder only'],why:'More tension makes it vibrate faster, which is a higher pitch.'},
  {q:'When should you tune?',o:['Every time you play','Once a month','Only when a string breaks'],why:'Strings drift all the time.'},
  {q:'If your string is too high, you should...',o:['Go a bit below, then tune up to the note','Keep tightening','Pluck harder'],why:'Tuning up to the note keeps it stable.'}]},

{id:'t03',wk:[3,4],t:'Your first chords: D, A and E',s:[
 {h:'What a chord is',x:'A chord is three or more notes played together. Most songs are built from a handful of chords, so a few shapes go a long way.'},
 {h:'Reading a chord box',x:'A chord box is a picture of the neck standing up. The six vertical lines are the strings, thick on the left. The thick bar at the top is the nut.\n\n- A number in a dot is which finger to use: 1 index, 2 middle, 3 ring, 4 pinky.\n- O above a string means play it open.\n- × means don\'t play that string.',fig:{fig:'chord',c:'D'},snd:[{l:'Hear D',chord:'D'}]},
 {h:'A and E',x:'A puts three fingers in a row on fret 2. E is like the A shape moved over one string, plus your first finger on fret 1.',fig:{fig:'chords',cs:['A','E']},snd:[{l:'Hear A',chord:'A'},{l:'Hear E',chord:'E'}]},
 {h:'Make every string ring',x:'Strum slowly, then pick one string at a time. If a string is dead, a finger is touching it. Arch your fingers more and press with the tips. Fix one string at a time.'}],
 qs:[{q:'In a chord box, × above a string means...',o:['Don\'t play it','Play it open','Use finger 1'],why:'× is mute or skip. O is open.'},
  {q:'A chord is...',o:['Several notes played together','One loud note','A kind of strum'],why:'Three or more notes at once.'},
  {q:'A string sounds dead in your chord. The usual cause is...',o:['Another finger is touching it','The guitar is too new','You strummed too softly'],why:'Arch your fingers so only the tips touch.'}]},

{id:'t04',wk:[5,6],t:'Changing chords in time',s:[
 {h:'Changes are the real skill',x:'Knowing a chord shape is step one. Getting to it in time is what makes songs work. Practice going back and forth between two chords, slowly, without stopping.'},
 {h:'One-minute changes',x:'Pick a pair, like A and D. Strum once per chord and count how many changes you make in a minute. Write it down. The number climbs every few days, which is great motivation.',go:{l:'Open one-minute changes',to:'changes'}},
 {h:'Anchor fingers',x:'Look for a finger that stays put or slides along the same string. Going from D to A, your first finger moves but the others leave together. Moving fingers as one "shape" is faster than placing them one by one.',fig:{fig:'chords',cs:['D','A']}},
 {h:'Keeping time',x:'Strum down on every beat and count "1, 2, 3, 4" out loud. If you are late changing, **keep strumming anyway**. Keeping the rhythm going matters more than a perfect chord.',fig:{fig:'strum',pat:'D-D-D-D-'},snd:[{l:'Four beats',clicks:{bpm:70,n:8,acc:4}}],go:{l:'Open the metronome',to:'metro'}}],
 qs:[{q:'If you are late reaching the next chord, you should...',o:['Keep strumming in time','Stop and restart the song','Slow down only for that bar'],why:'The rhythm keeps the music together.'},
  {q:'One-minute changes count...',o:['How many chord switches you make in a minute','How many songs you know','How long you can hold one chord'],why:'It measures how quickly you can switch chords.'},
  {q:'Moving fingers as one shape is...',o:['Faster than placing them one by one','Bad technique','Only for experts'],why:'Your hand learns the whole shape.'}]},

{id:'t05',wk:[7,8],t:'Minor chords: Am, Em and Dm',s:[
 {h:'Happy and sad',x:'Major chords sound bright. Minor chords sound darker or sadder. The difference is just **one note** moving down one fret.',snd:[{l:'A major',chord:'A'},{l:'A minor',chord:'Am'}]},
 {h:'The shapes',x:'Am is the E shape moved over one string. Em is the easiest chord there is: two fingers. Dm looks like a little triangle.',fig:{fig:'chords',cs:['Am','Em','Dm']}},
 {h:'Hear the change',x:'Play E then Em. Only your first finger lifts, and the mood changes completely. Try the same with A and Am, and D and Dm.',snd:[{l:'E then Em',chord:'E'},{l:'Em',chord:'Em'}]}],
 qs:[{q:'Minor chords usually sound...',o:['Darker or sadder','Brighter or happier','Louder'],why:'That darker colour comes from the lower third.'},
  {q:'E to Em differs by...',o:['One note','Every note','The number of strings'],why:'Lift one finger and the chord becomes minor.'},
  {q:'Which chord uses only two fingers?',o:['Em','Dm','A'],why:'Em is two fingers on fret 2.'}]},

{id:'t06',wk:[9,10],t:'G and C, and your first real songs',s:[
 {h:'Two big chords',x:'G and C stretch your hand more, so take them slowly. With G, D, C and Em you can play hundreds of popular songs.',fig:{fig:'chords',cs:['G','C']},snd:[{l:'G',chord:'G'},{l:'C',chord:'C'}]},
 {h:'Why the same chords keep showing up',x:'In the key of G, the chords G, C and D are the "home", "away" and "tension" chords. Songs move between them, so learning one song helps with the next. You will learn the reason in the Scales and keys chapters.'},
 {h:'Play along',x:'Strum-along songs in this app use the chords you know. Start slow, use the loop to repeat the hard bars, and let it speed up as you improve.',go:{l:'Open strum-along songs',to:'songs'}}],
 qs:[{q:'G, C and D in the key of G work like...',o:['Home, away and tension chords','Three random chords','Only for blues'],why:'They are chords I, IV and V.'},
  {q:'When a chord stretches your hand, it is best to...',o:['Go slowly and build it up','Skip it forever','Press as hard as possible'],why:'Relaxed slow practice builds the shape.'},
  {q:'Looping a hard bar helps because...',o:['You repeat only the part you need','It makes the song shorter','It changes the key'],why:'Focused repetition fixes the weak spot.'}]},

{id:'t07',wk:[11,13],t:'Strumming patterns and Grade 1 wrap-up',s:[
 {h:'Down and up',x:'Your strumming hand moves **down on the beat** and **up between beats**, like a pendulum, all the time. A pattern is just choosing when to hit the strings and when to miss them.',fig:{fig:'strum',pat:'DUDUDUDU'}},
 {h:'The classic pattern',x:'Down, down-up, up-down-up. Count "1, 2 and, and 4 and". The hand never stops; on beat 3 it moves down but misses the strings.',fig:{fig:'strum',pat:'D-DU-UDU'},snd:[{l:'Hear it',rhy:{bpm:80,beats:[1,.5,.5,-.5,.5,.5,.5],strum:true}}]},
 {h:'Grade 1 checklist',x:'- Tune your guitar.\n- Play A, D, E, Am, Em, Dm, G and C cleanly.\n- Change between them in time at a slow tempo.\n- Strum down strums and the classic pattern.\n- Play two or three songs from start to end.\n\nIt is fine if some are still shaky. Grade 2 keeps using all of them.'}],
 qs:[{q:'In strumming, your hand goes down on...',o:['The beat','The "and" between beats','Only beat 1'],why:'Down on the beat, up between beats.'},
  {q:'On a missed strum your hand...',o:['Keeps moving, just misses the strings','Stops','Goes the other way'],why:'The constant motion keeps you in time.'},
  {q:'The classic pattern is counted...',o:['1, 2 and, and 4 and','1, 2, 3, 4','1 and 2 and 3 and 4 and'],why:'D, DU, UDU.'}]}]},

{p:'Part 2: Grade 2',sub:'Weeks 14 to 24. Rhythm, blues and your first scale.',kind:'time',ch:[
{id:'t08',wk:[14,15],t:'Eighth notes and up strums',s:[
 {h:'Splitting the beat',x:'Each beat can be split in two: "1 and 2 and 3 and 4 and". These halves are **eighth notes**. Down strums land on the numbers, up strums on the "and".',fig:{fig:'beats',rows:[['Quarters',[1,1,1,1]],['Eighths',[.5,.5,.5,.5,.5,.5,.5,.5]]]},snd:[{l:'Eighths',rhy:{bpm:70,beats:[.5,.5,.5,.5,.5,.5,.5,.5],strum:true}}]},
 {h:'Syncopation',x:'When you skip a strum on the beat but hit the "and" around it, the rhythm feels pushed or bouncy. That is syncopation, and it is in almost all pop music.'},
 {h:'Practice tip',x:'Count out loud and keep the hand moving. Start at 60 BPM on the metronome. When it feels easy three times in a row, add 5 BPM.',go:{l:'Open the metronome',to:'metro'}}],
 qs:[{q:'Up strums usually land on...',o:['The "and"','The numbers','Only beat 4'],why:'Down on numbers, up on the ands.'},
  {q:'An eighth note lasts...',o:['Half a beat','One beat','Two beats'],why:'Two eighths fill one beat.'},
  {q:'When should you raise the tempo?',o:['When it feels easy a few times in a row','Every day no matter what','Never'],why:'Small steps once it is solid.'}]},

{id:'t09',wk:[16,17],t:'The 12-bar blues and 7th chords',s:[
 {h:'Seventh chords',x:'Add one more note to a major chord and you get a **dominant 7th**, with a bluesy, unfinished sound that wants to move.',fig:{fig:'chords',cs:['A7','D7','E7']},snd:[{l:'A7',chord:'A7'},{l:'D7',chord:'D7'},{l:'E7',chord:'E7'}]},
 {h:'The 12-bar pattern',x:'The blues uses three chords over 12 bars, in a fixed order. In A:',fig:{fig:'table',head:['Bars 1-4','Bars 5-8','Bars 9-12'],rows:[['A A A A','D D A A','E D A E']]}},
 {h:'Why it matters',x:'Thousands of songs use this exact shape, from old blues to rock and roll. Once you know it, you can jam with almost anyone.',go:{l:'Play the 12-bar blues',to:'songs'}}],
 qs:[{q:'How many bars are in a 12-bar blues?',o:['12','8','16'],why:'It is in the name.'},
  {q:'A 7th chord sounds...',o:['Bluesy, like it wants to move','Completely finished','Like a minor chord'],why:'The added note creates tension.'},
  {q:'The 12-bar blues in A uses...',o:['A, D and E','A, B and C','Only A'],why:'Chords I, IV and V of A.'}]},

{id:'t10',wk:[18,19],t:'Power chords and palm muting',s:[
 {h:'Two-note chords',x:'A power chord is just the root and the note a 5th above. It is neither major nor minor, so it fits almost anything, and it sounds huge with distortion.',fig:{fig:'chords',cs:['E5','A5']},snd:[{l:'E5',chord:'E5'},{l:'A5',chord:'A5'}]},
 {h:'Move it anywhere',x:'The shape stays the same as you slide it up the neck. The lowest note gives the chord its name. That is why knowing the notes on the thick strings matters.',fig:{fig:'fret',frets:5,marks:[[5,3,'G'],[4,5,'5']],mute:[0,1,2,3]}},
 {h:'Palm muting',x:'Rest the edge of your picking hand lightly on the strings right where they meet the bridge. Strums turn into a tight "chug". Too far forward and the notes die; too far back and there is no mute.'}],
 qs:[{q:'A power chord has...',o:['The root and a 5th','Three notes, major','Only one note'],why:'Root plus 5th, no third.'},
  {q:'A power chord is named after...',o:['Its lowest note','Its highest note','The fret number'],why:'The root is the lowest note.'},
  {q:'Palm muting uses the...',o:['Edge of your picking hand near the bridge','Fretting fingers','Capo'],why:'Light pressure near the bridge.'}]},

{id:'t11',wk:[20,21],t:'Your first scale: minor pentatonic',s:[
 {h:'What a scale is',x:'A scale is a set of notes that sound good together, played in order. The **minor pentatonic** has five notes and is the scale behind most rock and blues solos.'},
 {h:'Reading tab',x:'Tab shows six lines, one per string, with the **thin high E at the top**. Numbers are frets. Read left to right.',fig:{fig:'tab',lines:['e|-----------------5-8-','B|-------------5-8-----','G|---------5-7---------','D|-----5-7-------------','A|-5-7-----------------','E|-5-8-----------------']}},
 {h:'The shape at fret 5',x:'This is A minor pentatonic. The red dots are A, the root. Use one finger per fret: first finger on fret 5, ring or pinky on 7 and 8.',fig:{fig:'fret',frets:12,marks:[[5,5,'A'],[5,8],[4,5],[4,7,'A'],[3,5],[3,7],[2,5],[2,7,'A'],[1,5],[1,8],[0,5,'A'],[0,8]].map(m=>m[2]?m:[m[0],m[1],'','var(--gold)'])},snd:[{l:'Hear it',notes:[45,48,50,52,55,57],how:'seq',tim:'guitar'}]}],
 qs:[{q:'How many notes does a pentatonic scale have?',o:['5','7','12'],why:'Penta means five.'},
  {q:'In tab, the top line is...',o:['The thin high E string','The thick low E string','The A string'],why:'Tab is upside down compared to how you look at the neck.'},
  {q:'A number on a tab line means...',o:['Which fret to play','Which finger to use','How long to hold it'],why:'Tab shows frets, not fingers.'}]},

{id:'t12',wk:[22,24],t:'Fingerpicking and Grade 2 wrap-up',s:[
 {h:'Thumb and fingers',x:'In fingerpicking, your thumb plays the bass strings (6, 5, 4) and your index, middle and ring fingers take strings 3, 2 and 1. Each finger owns a string, so you do not have to look.'},
 {h:'A first pattern',x:'Hold a C chord. Thumb plays the root on string 5, then index, middle, ring, middle, index. Keep it slow and even.',fig:{fig:'tab',lines:['e|-------0-------','B|-----1---1-----','G|---0-------0---','D|---------------','A|-3-------------','E|---------------']},snd:[{l:'Hear it',notes:[48,55,60,64,60,55],how:'seq',tim:'guitar'}]},
 {h:'Grade 2 checklist',x:'- Strum eighth-note patterns with up strums.\n- Play a 12-bar blues with 7th chords.\n- Power chords on strings 6 and 5.\n- The minor pentatonic shape.\n- A simple fingerpicking pattern.'}],
 qs:[{q:'In fingerpicking, the thumb usually plays...',o:['The bass strings','Only string 1','Nothing'],why:'Thumb on 6, 5, 4.'},
  {q:'Giving each finger its own string helps because...',o:['You do not have to look','It is louder','It changes the key'],why:'Your hand learns where to go.'},
  {q:'The first note of a fingerpicking pattern is often...',o:['The chord\'s root in the bass','The highest string','A random note'],why:'The bass root grounds the chord.'}]}]},

{p:'Part 3: Grade 3',sub:'Weeks 25 to 36. Barre chords, keys and playing by ear.',kind:'time',ch:[
{id:'t13',wk:[25,27],t:'The F chord and barre chords',s:[
 {h:'Laying a finger flat',x:'A **barre** is one finger pressing several strings at once. The full F chord barres fret 1 with your first finger and puts the E shape on top with your other fingers.',fig:{fig:'chords',cs:['F barre']},snd:[{l:'Hear F',chord:'F barre'}]},
 {h:'Make it easier',x:'- Roll your first finger slightly onto its bony side.\n- Pull back with your arm a little, rather than squeezing with your thumb.\n- Start with the small F shape and build up.\n\nAlmost everyone takes weeks to get a clean barre. That is normal.',fig:{fig:'chord',c:'F'}},
 {h:'Minor barre',x:'Bm uses the Am shape with a barre at fret 2. It shows up in a lot of songs in G and D.',fig:{fig:'chord',c:'Bm'},snd:[{l:'Hear Bm',chord:'Bm'}]}],
 qs:[{q:'A barre is...',o:['One finger pressing several strings','A type of strum','A chord with no fingers'],why:'One finger lies across the strings.'},
  {q:'The full F chord uses which shape on top of the barre?',o:['E shape','D shape','C shape'],why:'It is the E shape moved up one fret.'},
  {q:'Getting a clean barre usually takes...',o:['Weeks of short practice','One try','Nothing, it is easy'],why:'Be patient with it.'}]},

{id:'t14',wk:[28,30],t:'Barre chords anywhere on the neck',s:[
 {h:'One shape, twelve chords',x:'Slide the F barre shape up two frets and it becomes G. Up two more, A. The root is on string 6, so the note there names the chord.'},
 {h:'Know the low strings',x:'Learn the notes on strings 6 and 5 and you can find any barre chord. Start with the natural notes.',fig:{fig:'fret',frets:12,lab:'nat',faint:false}},
 {h:'Two families',x:'- **E-shape** barre: root on string 6.\n- **A-shape** barre: root on string 5.\n\nThe same chord is usually reachable both ways, so pick the one closest to where your hand already is.',go:{l:'Open the fretboard explorer',to:'explore'}}],
 qs:[{q:'The F barre shape at fret 3 is...',o:['G','F','A'],why:'String 6, fret 3 is G.'},
  {q:'For an A-shape barre, the root is on...',o:['String 5','String 6','String 1'],why:'The A string is string 5.'},
  {q:'Why learn the notes on strings 6 and 5?',o:['To find any barre chord','To tune faster','They are the only notes'],why:'The root names the chord.'}]},

{id:'t15',wk:[31,33],t:'Keys, the capo and transposing',s:[
 {h:'What a key is',x:'A song\'s **key** is its home note and the family of chords around it. Songs in G lean on G, C, D and Em. Songs in A lean on A, D, E and F♯m.'},
 {h:'The capo',x:'A capo clamps across a fret and acts like a new nut. Play the G shape with a capo on fret 2 and you hear A. This lets you sing in a comfortable key and still use easy shapes.'},
 {h:'Transposing',x:'To move a song up, move every chord up by the same number of semitones. G C D up 2 becomes A D E. The song stays the same, only higher.',fig:{fig:'table',head:['Original','Up 2 semitones'],rows:[['G','A'],['C','D'],['D','E'],['Em','F♯m']]}}],
 qs:[{q:'A capo on fret 2 makes a G shape sound like...',o:['A','G','F'],why:'Two semitones above G is A.'},
  {q:'To transpose a song, you...',o:['Move every chord by the same amount','Change only the first chord','Play it faster'],why:'Every chord moves together.'},
  {q:'A key is...',o:['A home note and its family of chords','A type of guitar','A strumming pattern'],why:'The home note plus the chords that fit it.'}]},

{id:'t16',wk:[34,36],t:'Playing by ear, and what comes next',s:[
 {h:'Finding a song yourself',x:'- Find the home note by humming the last note of the song.\n- Try the chords from that key: I, IV, V and vi.\n- Listen for when the bass moves, that is usually a chord change.\n\nThe interval and chord games in this app train exactly this.'},
 {h:'Guitar knowledge carries to piano',x:'Note names, chords, scales, keys and rhythm are the same on every instrument. A C chord is C E G whether you strum it or press it.',fig:{fig:'chord',c:'C'}},
 {h:'Week 36: keyboard decision',x:'By now you can decide whether to keep focusing on guitar, add keyboard, or both. The Keyboard basics chapters in the Library are a good place to start.'}],
 qs:[{q:'To find a song\'s home note, hum...',o:['The last note','The first word','Any note'],why:'Songs usually end on home.'},
  {q:'A C chord on piano has the notes...',o:['C E G','C D E','C F G'],why:'Same notes as on guitar.'},
  {q:'A change in the bass usually means...',o:['A chord change','The song is over','A key change every time'],why:'Bass notes follow chord roots.'}]}]},

/* =================== TOPICS =================== */
{p:'Reading sheet music',sub:'From the staff to key signatures, one step at a time.',kind:'topic',ch:[
{id:'r01',t:'The staff and the treble clef',s:[
 {h:'Five lines',x:'Music is written on a **staff**: five lines and the four spaces between them. Higher on the staff means higher in pitch.',fig:{fig:'staff',n:['E4:q','G4:q','B4:q','D5:q','F5:q'],lab:true},snd:[{l:'Hear them',notes:[64,67,71,74,77],how:'seq'}]},
 {h:'The clef',x:'The curly sign at the start is the **treble clef**, also called the G clef. Its curl wraps around the second line, marking it as **G**. Guitar, voice and the piano\'s right hand all use it.',fig:{fig:'staff',n:['G4:w:G'],lab:true}},
 {h:'Guitar sounds an octave lower',x:'Guitar music is written one octave higher than it sounds, so the notes stay on the staff. You don\'t need to do anything about it; just read the notes as written.'}],
 qs:[{q:'How many lines does a staff have?',o:['5','4','6'],why:'Five lines, four spaces.'},
  {q:'The treble clef marks which line as G?',o:['The second line from the bottom','The top line','The middle line'],why:'Its curl circles the G line.'},
  {q:'Higher on the staff means...',o:['Higher pitch','Louder','Longer'],why:'Position shows pitch.'}]},

{id:'r02',t:'Naming notes on the staff',s:[
 {h:'The lines',x:'From bottom to top, the lines are **E G B D F**. Remember: **E**very **G**ood **B**oy **D**oes **F**ine.',fig:{fig:'staff',n:['E4:w','G4:w','B4:w','D5:w','F5:w'],lab:true}},
 {h:'The spaces',x:'The spaces spell **F A C E**, from bottom to top.',fig:{fig:'staff',n:['F4:w','A4:w','C5:w','E5:w'],lab:true},snd:[{l:'F A C E',notes:[65,69,72,76],how:'seq'}]},
 {h:'Step by step',x:'Line, space, line, space goes up the alphabet one letter at a time. If you know one note, you can count to the next.',fig:{fig:'staff',n:['E4:q','F4:q','G4:q','A4:q','B4:q','C5:q','D5:q','E5:q','F5:q'],lab:true},snd:[{l:'Hear the climb',notes:[64,65,67,69,71,72,74,76,77],how:'seq'}],go:{l:'Play the staff notes game',to:'staffgame'}}],
 qs:[{q:'The treble lines from bottom to top are...',o:['E G B D F','F A C E','G B D F A'],why:'Every Good Boy Does Fine.'},
  {q:'The treble spaces spell...',o:['FACE','EGBDF','CAGE'],why:'F, A, C, E from the bottom.'},
  {q:'Moving from a line to the space just above it goes up...',o:['One letter','Two letters','An octave'],why:'Lines and spaces step through the alphabet.'}]},

{id:'r03',t:'Note lengths and rests',s:[
 {h:'How long to hold',x:'The shape of a note tells you how many beats it lasts.',fig:{fig:'staff',n:['C5:w:4','|','C5:h:2','C5:h:2','|','C5:q:1','C5:q:1','C5:q:1','C5:q:1','|','C5:e:½','C5:e:½','C5:e:½','C5:e:½','C5:h:2']},snd:[{l:'Hear them',notes:[72,72,72,72,72,72,72,72,72,72,72],durs:[4,2,2,1,1,1,1,.5,.5,.5,.5],bpm:90}]},
 {h:'The names',x:'- **Whole note**: hollow, no stem, 4 beats.\n- **Half note**: hollow with a stem, 2 beats.\n- **Quarter note**: filled with a stem, 1 beat.\n- **Eighth note**: filled with a flag, half a beat.\n\nEach one is half the length of the one before.'},
 {h:'Rests are silence',x:'Every note length has a matching **rest**, a symbol that means "silent for this long". Keep counting through rests.',fig:{fig:'staff',n:['r:w:4','|','r:h:2','r:q:1','r:e:½','r:e:½']}},
 {h:'Dots',x:'A dot after a note adds half its length again. A dotted half note is 2 + 1 = **3 beats**.',fig:{fig:'staff',n:['C5:h.:3','C5:q:1']}}],
 qs:[{q:'A half note lasts...',o:['2 beats','1 beat','4 beats'],why:'Half of a whole note.'},
  {q:'A dotted half note lasts...',o:['3 beats','2.5 beats','4 beats'],why:'2 plus half of 2.'},
  {q:'A rest means...',o:['Silence for that long','Stop the song','Play louder'],why:'Rests are counted silence.'}]},

{id:'r04',t:'Time signatures and bars',s:[
 {h:'Bars',x:'Music is cut into **bars** (also called measures) by vertical **bar lines**. Each bar holds the same number of beats.'},
 {h:'The two numbers',x:'The **time signature** at the start tells you:\n\n- **Top number**: how many beats in each bar.\n- **Bottom number**: which note gets one beat (4 means a quarter note).\n\n4/4 is so common it is called "common time".',fig:{fig:'staff',ts:'4/4',n:['C5:q','D5:q','E5:q','C5:q','|','E5:h','E5:h','||']},snd:[{l:'Hear it',notes:[72,74,76,72,76,76],durs:[1,1,1,1,2,2],bpm:90}]},
 {h:'Three beats: waltz time',x:'3/4 has three beats per bar: ONE two three. Amazing Grace and many waltzes use it.',fig:{fig:'staff',ts:'3/4',n:['G4:q','C5:h','|','E5:q','D5:q','C5:q','|','E5:h.','||']},snd:[{l:'Count ONE two three',clicks:{bpm:90,n:9,acc:3}}]}],
 qs:[{q:'In 3/4, each bar has...',o:['3 beats','4 beats','6 beats'],why:'The top number is beats per bar.'},
  {q:'A bottom number of 4 means...',o:['A quarter note gets one beat','There are 4 bars','Play 4 times'],why:'4 refers to the quarter note.'},
  {q:'4/4 is also called...',o:['Common time','Waltz time','Cut time'],why:'It is the most common.'}]},

{id:'r05',t:'Ledger lines and the bass clef',s:[
 {h:'Going off the staff',x:'For notes above or below the staff, short extra lines called **ledger lines** extend it. **Middle C** sits on one ledger line below the treble staff.',fig:{fig:'staff',n:['C4:w:Mid C','D4:w','A5:w','C6:w'],lab:true},snd:[{l:'Middle C',notes:[60],how:'seq'}]},
 {h:'The bass clef',x:'Low notes use the **bass clef**, or F clef. Its two dots sit around the F line. The piano\'s left hand and the bass guitar read it.',fig:{fig:'staff',clef:'bass',n:['F3:w:F'],lab:true}},
 {h:'Bass clef names',x:'- Lines: **G B D F A**, "Good Boys Do Fine Always".\n- Spaces: **A C E G**, "All Cows Eat Grass".',fig:{fig:'staff',clef:'bass',n:['G2:q','B2:q','D3:q','F3:q','A3:q','|','A2:q','C3:q','E3:q','G3:q'],lab:true}}],
 qs:[{q:'Middle C in treble clef sits...',o:['On one ledger line below the staff','On the bottom line','In the top space'],why:'One ledger line below.'},
  {q:'The bass clef spaces spell...',o:['A C E G','F A C E','E G B D F'],why:'All Cows Eat Grass.'},
  {q:'The bass clef is also called the...',o:['F clef','G clef','C clef'],why:'Its dots surround the F line.'}]},

{id:'r06',t:'Sharps, flats and naturals',s:[
 {h:'Between the letters',x:'Between most letters there is an extra note: a black key on the piano, or one fret on guitar.\n\n- **Sharp ♯** raises a note by one semitone (one fret).\n- **Flat ♭** lowers it by one semitone.\n- **Natural ♮** cancels a sharp or flat.',fig:{fig:'keys',from:60,oct:1,lab:'all',hl:[61,63]}},
 {h:'On the staff',x:'The sign goes in front of the note on its line or space. It lasts until the end of that bar.',fig:{fig:'staff',n:['F4:q','F#4:q','F#4:q','Fn4:q','|','B4:h','Bb4:h'],lab:true},snd:[{l:'Hear it',notes:[65,66,66,65,71,70],durs:[1,1,1,1,2,2],bpm:90}]},
 {h:'Two names, one sound',x:'F♯ and G♭ are the same key on the piano. Which name is used depends on the key of the song.'}],
 qs:[{q:'A sharp raises a note by...',o:['One semitone','One whole tone','An octave'],why:'One fret, the next key.'},
  {q:'A natural sign...',o:['Cancels a sharp or flat','Makes a note longer','Means rest'],why:'It returns the note to plain.'},
  {q:'F♯ is the same sound as...',o:['G♭','F♭','E♯♯'],why:'The black key between F and G.'}]},

{id:'r07',t:'Key signatures',s:[
 {h:'Saving ink',x:'If a song uses F♯ all the time, writing ♯ every time gets messy. Instead a **key signature** at the start shows which notes are always sharp or flat.',fig:{fig:'staff',key:1,n:['G4:q','A4:q','B4:q','C5:q','|','D5:q','E5:q','F#5:q:F♯','G5:q','||'],lab:true}},
 {h:'Reading it',x:'One sharp on the F line means **every F is F♯**, in every octave, for the whole song. This is the key of G major.\n\nThe order of sharps is always F C G D A E B. The order of flats is the reverse: B E A D G C F.',fig:{fig:'staff',key:-1,n:['F4:q','G4:q','A4:q','Bb4:q:B♭','|','C5:q','D5:q','E5:q','F5:q','||'],lab:true}},
 {h:'Quick key finder',x:'- **Sharps**: the last sharp is one semitone below the key. Last sharp F♯ means G major.\n- **Flats**: the second-to-last flat is the key. B♭ E♭ means B♭ major.\n- One flat is F major (memorize it).'}],
 qs:[{q:'One sharp in the key signature means every...',o:['F is played as F♯','Note is played sharp','First note is sharp'],why:'The sharp sits on F.'},
  {q:'The order of sharps starts with...',o:['F C G','C G D','B E A'],why:'F C G D A E B.'},
  {q:'A key signature with one sharp is...',o:['G major','D major','F major'],why:'Last sharp F♯, a semitone below is G.'}]}]},

{p:'Rhythm',sub:'Beats, tempo and counting.',kind:'topic',ch:[
{id:'y01',t:'Beat, tempo and counting',s:[
 {h:'The beat',x:'The **beat** is the steady pulse you tap your foot to. **Tempo** is how fast it goes, measured in **BPM**, beats per minute. 60 BPM is one beat per second.',snd:[{l:'60 BPM',clicks:{bpm:60,n:4,acc:4}},{l:'120 BPM',clicks:{bpm:120,n:8,acc:4}}]},
 {h:'Count out loud',x:'Count "1, 2, 3, 4" through every bar. Beat 1 is the strongest. Saying it out loud feels silly but it is the fastest way to lock in.'},
 {h:'Use the metronome',x:'Play with a metronome slowly before you play fast. If you can\'t play it slow, you can\'t play it fast.',go:{l:'Open the metronome',to:'metro'}}],
 qs:[{q:'BPM stands for...',o:['Beats per minute','Bars per measure','Bass pitch marker'],why:'Tempo is measured in beats per minute.'},
  {q:'The strongest beat in 4/4 is...',o:['Beat 1','Beat 4','All are equal'],why:'Beat 1 starts the bar.'},
  {q:'60 BPM is...',o:['One beat per second','Two beats per second','One beat per minute'],why:'60 beats in 60 seconds.'}]},

{id:'y02',t:'Eighths, dots and ties',s:[
 {h:'Eighth notes',x:'Count eighths as "1 and 2 and". Two eighths are often joined by a **beam** instead of flags.',fig:{fig:'staff',ts:'4/4',n:['C5:e','C5:e','C5:e','C5:e','C5:q','C5:q','||']},snd:[{l:'Hear it',notes:[72,72,72,72,72,72],durs:[.5,.5,.5,.5,1,1],bpm:80}]},
 {h:'Ties',x:'A curved line joining two notes of the **same pitch** is a **tie**: play once and hold for both lengths. A half tied to a quarter is 3 beats.'},
 {h:'Dotted quarter',x:'A dotted quarter is 1½ beats. It usually pairs with an eighth: "1 (and) 2 and". You hear it at the start of countless songs.',fig:{fig:'staff',n:['C5:q.','C5:e','C5:h','||']},snd:[{l:'Hear it',notes:[72,72,72],durs:[1.5,.5,2],bpm:80}]}],
 qs:[{q:'A tie joins notes of...',o:['The same pitch','Different pitches','Any rests'],why:'Same pitch, held through.'},
  {q:'A dotted quarter lasts...',o:['1½ beats','2 beats','1 beat'],why:'1 plus half of 1.'},
  {q:'Eighths are counted...',o:['1 and 2 and','1 2 3 4','1 e and a'],why:'Two per beat.'}]}]},

{p:'Chords',sub:'How chords are built and named.',kind:'topic',ch:[
{id:'c01',t:'How chords are built',s:[
 {h:'Stacking thirds',x:'A basic chord, a **triad**, stacks three notes: the **root**, the **third** and the **fifth**. C major is C, E and G.',fig:{fig:'keys',from:60,oct:1,lab:'white',hl:[60,64,67]},snd:[{l:'C E G',notes:[60,64,67],how:'seq'},{l:'Together',notes:[60,64,67],how:'chord'}]},
 {h:'Major and minor',x:'- **Major**: root, up 4 semitones, up 3 more. C E G.\n- **Minor**: root, up 3 semitones, up 4 more. C E♭ G.\n\nOnly the middle note changes.',fig:{fig:'keys',from:60,oct:1,lab:'all',hl:[60,63,67]},snd:[{l:'C major',notes:[60,64,67],how:'chord'},{l:'C minor',notes:[60,63,67],how:'chord'}]},
 {h:'Guitar repeats notes',x:'A guitar chord often has 5 or 6 strings ringing but still only 3 different notes, doubled in different octaves. Open C plays C E G C E.',fig:{fig:'chord',c:'C'}}],
 qs:[{q:'A triad has...',o:['Three notes','Two notes','Six notes'],why:'Root, third, fifth.'},
  {q:'C minor is...',o:['C E♭ G','C E G','C F G'],why:'The third is lowered.'},
  {q:'Major and minor triads differ in the...',o:['Third','Root','Fifth'],why:'Only the middle note changes.'}]},

{id:'c02',t:'Chord names decoded',s:[
 {h:'Reading the symbols',x:'',fig:{fig:'table',head:['Symbol','Means','Notes in C'],rows:[['C','Major','C E G'],['Cm','Minor','C E♭ G'],['C7','Dominant 7th','C E G B♭'],['Cmaj7','Major 7th','C E G B'],['Cm7','Minor 7th','C E♭ G B♭'],['Csus2','2 instead of 3','C D G'],['Csus4','4 instead of 3','C F G'],['C5','Power chord','C G'],['C/G','C with G in the bass','G C E G']]}},
 {h:'Sus chords',x:'**Sus** chords swap the third for a 2nd or 4th. They sound open and unresolved and are easy decorations on D and A.',fig:{fig:'chords',cs:['Dsus2','D','Dsus4']},snd:[{l:'Dsus2, D, Dsus4, D',notes:[],how:'prog',prog:[[62,64,69],[62,66,69],[62,67,69],[62,66,69]]}]},
 {h:'Major 7th',x:'Fmaj7 is a soft, dreamy chord and much easier than a full F.',fig:{fig:'chord',c:'Fmaj7'},snd:[{l:'Fmaj7',chord:'Fmaj7'}]}],
 qs:[{q:'C7 adds which note to C major?',o:['B♭','B','D'],why:'Dominant 7th is a flat 7.'},
  {q:'Csus4 has...',o:['C F G','C E G','C D G'],why:'The 4th replaces the 3rd.'},
  {q:'C/G means...',o:['C chord with G as the lowest note','C or G','Play C then G'],why:'The note after the slash is the bass.'}]}]},

{p:'Scales and keys',sub:'Why some notes belong together.',kind:'topic',ch:[
{id:'k01',t:'Semitones and the major scale',s:[
 {h:'Steps',x:'A **semitone** (half step) is the smallest step: one fret, or the very next key. A **tone** (whole step) is two semitones.\n\nOn piano, E to F and B to C have no black key between them, so they are only a semitone apart.',fig:{fig:'keys',from:60,oct:1,lab:'all'}},
 {h:'The major scale formula',x:'Every major scale uses the same pattern of steps:\n\n**W W H W W W H** (W = whole, H = half).\n\nStarting on C, this lands only on white keys: C D E F G A B C.',fig:{fig:'keys',from:60,oct:1,lab:'white',hl:[60,62,64,65,67,69,71,72]},snd:[{l:'C major scale',notes:[60,62,64,65,67,69,71,72],how:'seq'}]},
 {h:'Any key',x:'Start the same pattern on G and you need F♯ to keep the steps right: G A B C D E F♯ G. That is why G major has one sharp.',fig:{fig:'keys',from:55,oct:1,lab:'all',hl:[55,57,59,60,62,64,66,67]},snd:[{l:'G major scale',notes:[55,57,59,60,62,64,66,67],how:'seq'}]}],
 qs:[{q:'The major scale pattern is...',o:['W W H W W W H','W H W W H W W','H W W W H W W'],why:'Whole, whole, half, whole, whole, whole, half.'},
  {q:'Which pair is only a semitone apart?',o:['E and F','C and D','G and A'],why:'No black key between E and F.'},
  {q:'G major needs which sharp?',o:['F♯','C♯','G♯'],why:'To keep the pattern.'}]},

{id:'k02',t:'Keys, chord numbers and the circle of fifths',s:[
 {h:'Chords in a key',x:'Build a triad on each note of the scale and you get the key\'s chords. They are numbered with Roman numerals: big for major, small for minor.',fig:{fig:'table',head:['I','ii','iii','IV','V','vi','vii°'],rows:[['C','Dm','Em','F','G','Am','B°'],['G','Am','Bm','C','D','Em','F♯°'],['D','Em','F♯m','G','A','Bm','C♯°'],['A','Bm','C♯m','D','E','F♯m','G♯°']]}},
 {h:'I, IV, V and vi',x:'Most pop songs use mostly I, IV, V and vi. The famous "four chord" pattern is I V vi IV: in G that is G D Em C.',snd:[{l:'G D Em C',how:'prog',notes:[],prog:[[55,59,62],[50,54,57],[52,55,59],[48,52,55]],tim:'guitar'}]},
 {h:'The circle of fifths',x:'Keys arranged in a circle, each a 5th above the last. Going clockwise adds one sharp; counter-clockwise adds one flat. Neighbours share most of their chords, which is why songs move easily between them.',fig:{fig:'circle'}}],
 qs:[{q:'In C major, the vi chord is...',o:['Am','Em','F'],why:'The 6th note is A, and the chord is minor.'},
  {q:'Small Roman numerals mean...',o:['Minor chords','Quiet chords','Short chords'],why:'Capitals major, lowercase minor.'},
  {q:'Moving clockwise on the circle of fifths adds...',o:['One sharp','One flat','One octave'],why:'C, G (1♯), D (2♯) and so on.'}]}]},

{p:'Intervals and ear training',sub:'Hearing the distance between notes.',kind:'topic',ch:[
{id:'e01',t:'Intervals',s:[
 {h:'Distance between two notes',x:'An **interval** is the distance between two notes, counted in semitones. Every interval has its own colour, and you can learn to recognize them by ear.'},
 {h:'Song starts',x:'Linking an interval to a song you know is the quickest way to learn it.',fig:{fig:'table',head:['Semitones','Interval','Sounds like'],rows:[['1','Minor 2nd','Jaws theme'],['2','Major 2nd','Happy Birthday (first 2 notes up)'],['3','Minor 3rd','Greensleeves'],['4','Major 3rd','Oh When the Saints'],['5','Perfect 4th','Here Comes the Bride'],['7','Perfect 5th','Twinkle Twinkle (1st to 2nd)'],['9','Major 6th','My Bonnie Lies Over the Ocean'],['12','Octave','Somewhere Over the Rainbow']]},snd:[{l:'Major 3rd',notes:[60,64],how:'seq'},{l:'Perfect 4th',notes:[60,65],how:'seq'},{l:'Perfect 5th',notes:[60,67],how:'seq'},{l:'Octave',notes:[60,72],how:'seq'}]},
 {h:'On guitar',x:'Each fret is one semitone, so frets 0 and 7 on one string make a perfect 5th, and the same note on the next string up is a 4th away (except G to B, which is a major 3rd).',go:{l:'Train intervals',to:'iv'}}],
 qs:[{q:'An interval is...',o:['The distance between two notes','A type of chord','A rest'],why:'Measured in semitones.'},
  {q:'A perfect 5th is how many semitones?',o:['7','5','4'],why:'C to G.'},
  {q:'Why link intervals to songs?',o:['It makes them easy to recognize','It is required by law','It tunes the guitar'],why:'Memory hooks.'}]},

{id:'e02',t:'Relative and perfect pitch',s:[
 {h:'Two skills',x:'- **Relative pitch**: hearing how notes relate (intervals, chords). This is the most useful ear skill and anyone can build it.\n- **Perfect (absolute) pitch**: naming a note with no reference. Adults can make real progress with daily short practice, but treat it as a bonus.'},
 {h:'How to practice',x:'- A few minutes every day beats an hour once a week.\n- Sing or hum what you hear. Your voice connects your ear to your memory.\n- Start with just two notes or two intervals, add more only when you score 17 out of 20.',go:{l:'Open perfect pitch',to:'pp'}}],
 qs:[{q:'Which ear skill is most useful for playing songs?',o:['Relative pitch','Perfect pitch','Neither'],why:'Music is about relationships between notes.'},
  {q:'Best practice schedule for ear training?',o:['A few minutes every day','One long session a month','Only before shows'],why:'Short and often.'},
  {q:'Singing back what you hear helps because...',o:['It links your ear and memory','It is louder','It replaces the guitar'],why:'Your voice is a direct test of what you heard.'}]}]},

{p:'The fretboard',sub:'Finding any note on the guitar.',kind:'topic',ch:[
{id:'f01',t:'Learning the fretboard',s:[
 {h:'Natural notes',x:'Start with the natural notes (no sharps or flats). Remember: there is no sharp between **B and C** or **E and F**; they are one fret apart. Every other pair has a fret between.',fig:{fig:'fret',frets:12,lab:'nat'}},
 {h:'Fret 12 resets',x:'At fret 12 every string plays its open note an octave higher. Everything after that repeats.'},
 {h:'The fifth-fret rule',x:'Fret 5 on one string is the same note as the next open string, except on the G string, where you use fret 4. This is also an old way to tune by ear.',fig:{fig:'fret',frets:5,marks:[[5,5,'A'],[4,5,'D'],[3,5,'G'],[2,4,'B'],[1,5,'E']]},go:{l:'Open the fretboard explorer',to:'explore'}}],
 qs:[{q:'Which pair has no fret between them?',o:['B and C','C and D','F and G'],why:'B to C and E to F are one semitone.'},
  {q:'Fret 12 on any string is...',o:['The open note an octave higher','A random note','Always C'],why:'12 semitones is an octave.'},
  {q:'On the G string, which fret matches the open B string?',o:['4','5','7'],why:'G to B is only 4 semitones.'}]}]},

{p:'Keyboard basics',sub:'Getting ready for piano.',kind:'topic',ch:[
{id:'p01',t:'Finding your way on the keyboard',s:[
 {h:'The pattern',x:'Black keys come in groups of **two** and **three**. **C** is the white key just left of each group of two. Find C and you can find everything.',fig:{fig:'keys',from:48,oct:2,lab:'white',hl:[48,60,72]}},
 {h:'Middle C',x:'Middle C is the C nearest the middle of the piano, usually under the brand name. It is the C written on one ledger line below the treble staff.',snd:[{l:'Middle C',notes:[60],how:'seq'}]},
 {h:'Finger numbers',x:'On piano, thumbs are **1** and pinkies are **5**, on both hands. (On guitar the index is 1, because the thumb is behind the neck.)'}],
 qs:[{q:'C is just left of...',o:['The group of two black keys','The group of three black keys','Every black key'],why:'C sits left of the twins.'},
  {q:'On piano, finger 1 is the...',o:['Thumb','Index finger','Pinky'],why:'Unlike guitar.'},
  {q:'How are black keys grouped?',o:['In twos and threes','In fours','Evenly'],why:'2, 3, 2, 3...'}]},

{id:'p02',t:'First chords on piano',s:[
 {h:'Same chords, new shape',x:'Play a triad with fingers **1, 3 and 5** of the right hand. C major is C E G, all white keys. Skip-a-key, skip-a-key.',fig:{fig:'keys',from:60,oct:1,lab:'white',hl:[60,64,67]},snd:[{l:'C',notes:[60,64,67],how:'chord'}]},
 {h:'The I IV V in C',x:'C, F and G are all white-key triads with the same skip shape. Try moving between them.',snd:[{l:'C F G C',how:'prog',notes:[],prog:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]]}]},
 {h:'Left hand bass',x:'Add the chord\'s root with your left hand an octave or two lower, and you already sound like a pianist accompanying a song.'}],
 qs:[{q:'Right hand triads usually use fingers...',o:['1, 3 and 5','1, 2 and 3','2, 4 and 5'],why:'Thumb, middle, pinky.'},
  {q:'Which chords in C are all white keys?',o:['C, F and G','C, D and E7','Only C'],why:'C, F and G major triads.'},
  {q:'The left hand often plays...',o:['The chord\'s root','The melody only','Nothing'],why:'A bass note supports the chord.'}]}]},

{p:'Practice smart',sub:'Getting better faster.',kind:'topic',ch:[
{id:'s01',t:'How to practice well',s:[
 {h:'Daily and short',x:'20 to 30 minutes every day beats three hours on Sunday. Your hands and brain consolidate overnight.'},
 {h:'A simple routine',x:'- **3 min**: tune and warm up.\n- **10 min**: your current lesson.\n- **10 min**: a song.\n- **5 min**: theory or ear training.',go:{l:'Start the practice routine',to:'routine'}},
 {h:'Slow is fast',x:'Practise slowly enough to play it right. Mistakes you repeat become habits too. Speed comes from clean, relaxed repetition.'},
 {h:'Look after your hands',x:'Sore fingertips are normal early on. Sharp pain, numbness or wrist pain is not; stop and rest. A teacher lesson early on can fix posture problems before they stick.'}],
 qs:[{q:'Which is better?',o:['20 minutes every day','3 hours once a week','Only when inspired'],why:'Consistency wins.'},
  {q:'Practising slowly helps because...',o:['You repeat the right movement','It is boring','It makes songs shorter'],why:'Clean reps build good habits.'},
  {q:'Sharp wrist pain means...',o:['Stop and rest','Push through','Play faster'],why:'Pain is a warning.'}]}]}
];
