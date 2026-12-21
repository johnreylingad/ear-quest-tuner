/* Ear Quest lessons. Weeks 1 to 4.
   Card: x = text, fig = picture, snd = sound buttons.
   fig types: fret {frets, marks:[[string,fret,label]], lab:'all'|'nat'|'open', open:[strings], mute:[strings]}  (string 0 = thin high E, 5 = thick low E)
              keys {from, oct, hl:[midi], lab:'white'|'all'}
              beats {rows:[[label,[lengths in beats, negative = rest]]]}
   snd: {l, notes:[midi], how:'seq'|'chord'|'strum'} or {l, clicks:{bpm,n,acc}} or {l, rhy:{bpm, beats:[...]}}
   qs: o[0] is always the right answer (the app shuffles them). */
window.LESSONS=[
/* ---------- Week 1: sound basics ---------- */
{id:'w1d1',w:1,t:'What is a note?',cards:[
 {x:'All sound is something vibrating. A guitar string moves back and forth very fast and shakes the air. Faster vibration sounds higher. Slower vibration sounds lower. How high or low a sound is is called its pitch.',
  snd:[{l:'Low sound',notes:[40],how:'seq',tim:'guitar'},{l:'High sound',notes:[64],how:'seq',tim:'guitar'}]},
 {x:'A note is a sound with one steady pitch. Musicians name notes with just seven letters: A, B, C, D, E, F and G.',
  fig:{fig:'keys',from:60,oct:1,lab:'white'},snd:[{l:'Hear C D E F G A B',notes:[60,62,64,65,67,69,71],how:'seq'}]},
 {x:'After G, the letters start again at A, only higher. There is no H. The pattern repeats all the way up and all the way down.',
  snd:[{l:'Hear A to G, then A again',notes:[57,59,60,62,64,65,67,69],how:'seq'}]},
 {x:'Your guitar has six strings. The thinnest one plays a high E. The thickest one also plays an E, just much lower.',
  fig:{fig:'fret',frets:5,marks:[[0,0,'E'],[5,0,'E']]},snd:[{l:'Thickest string, E',notes:[40],how:'seq',tim:'guitar'},{l:'Thinnest string, E',notes:[64],how:'seq',tim:'guitar'}]}],
 tryit:'Pluck your thickest string, then your thinnest. Say "E" out loud for both. Notice they sound related, even though one is much higher.',
 qs:[{q:'What letter comes after G?',o:['A','H','G again'],why:'Note names only use A to G, then start again at A.'},
  {q:'A higher pitch means the string vibrates...',o:['Faster','Slower','Louder'],why:'Faster vibration gives a higher pitch.'},
  {q:'How many letters are used to name notes?',o:['7','12','26'],why:'A, B, C, D, E, F, G.'}]},

{id:'w1d2',w:1,t:'Octaves: same note, higher',cards:[
 {x:'Play a C, then the next C up. They sound like the same note, just higher. That distance is called an octave.',
  snd:[{l:'C, then C an octave up',notes:[60,72],how:'seq'},{l:'Both together',notes:[60,72],how:'chord'}]},
 {x:'On a piano you can see it. The pattern of white and black keys repeats every octave. Every C sits just left of a pair of black keys.',
  fig:{fig:'keys',from:48,oct:2,hl:[48,60,72],lab:'white'}},
 {x:'An octave up, the string vibrates exactly twice as fast. That perfect 2 to 1 match is why the two notes blend so well.',
  snd:[{l:'A, then A an octave up',notes:[57,69],how:'seq'}]},
 {x:'On guitar, fret 12 is exactly one octave above the open string. That is why fret 12 has a double dot on most guitars.',
  fig:{fig:'fret',frets:12,marks:[[5,0,'E'],[5,12,'E']]},snd:[{l:'Open low E, then fret 12',notes:[40,52],how:'seq',tim:'guitar'}]}],
 tryit:'Pluck the open low E string, then press it at fret 12 and pluck again. Hear how it is the same note, higher. Try it on every string.',
 qs:[{q:'An octave up from A is...',o:['A','B','G'],why:'An octave is the same letter, higher.'},
  {q:'Which fret is one octave above the open string?',o:['12','5','7'],why:'Fret 12, the one with the double dot.'},
  {q:'Two notes an octave apart sound...',o:['Like the same note, higher or lower','Completely unrelated','Out of tune'],why:'They blend almost as one note.'}]},

{id:'w1d3',w:1,t:'Sharps and flats',cards:[
 {x:'Between most letters there is one more note hiding. On a piano these are the black keys.',
  fig:{fig:'keys',from:60,oct:1,lab:'all',hl:[61,63,66,68,70]}},
 {x:'Sharp (♯) means one step higher. C♯ is the note just above C. Flat (♭) means one step lower. D♭ is just below D.',
  snd:[{l:'C, then C♯',notes:[60,61],how:'seq'},{l:'D, then D♭',notes:[62,61],how:'seq'}]},
 {x:'So C♯ and D♭ are the same note with two names, like a person with a nickname. This app uses sharps to keep things simple.'},
 {x:'Two pairs have no note between them: B to C, and E to F. Remember "BC and EF are next-door neighbours."',
  fig:{fig:'keys',from:60,oct:1,lab:'white',hl:[64,65,71,72]},snd:[{l:'E to F',notes:[64,65],how:'seq'},{l:'B to C',notes:[71,72],how:'seq'}]},
 {x:'That gives 12 different notes in every octave: C, C♯, D, D♯, E, F, F♯, G, G♯, A, A♯, B. Then C again.',
  snd:[{l:'All 12 notes',notes:[60,61,62,63,64,65,66,67,68,69,70,71,72],how:'seq'}]}],
 tryit:'On your thinnest string, play open (E), then fret 1. Fret 1 is F, because E and F are neighbours. Fret 2 is F♯.',
 qs:[{q:'C♯ is...',o:['One step above C','One step below C','The same as C'],why:'Sharp means one step higher.'},
  {q:'Which pair has NO note between them?',o:['E and F','C and D','G and A'],why:'B-C and E-F are next-door neighbours.'},
  {q:'Another name for D♭ is...',o:['C♯','D♯','E'],why:'One step below D is the same note as one step above C.'}]},

{id:'w1d4',w:1,t:'Half steps and whole steps',cards:[
 {x:'A half step is the smallest distance between two notes: the very next key on a piano, or the very next fret on a guitar.',
  snd:[{l:'E to F, a half step',notes:[64,65],how:'seq'}]},
 {x:'A whole step is two half steps put together. C to D is a whole step, because C♯ sits in between.',
  snd:[{l:'C to D, a whole step',notes:[60,62],how:'seq'}]},
 {x:'On guitar it is easy to see: one fret is a half step, two frets is a whole step.',
  fig:{fig:'fret',frets:5,marks:[[0,0,'E'],[0,1,'F'],[0,3,'G']]},snd:[{l:'E, F, G on the thin string',notes:[64,65,67],how:'seq',tim:'guitar'}]},
 {x:'E to F is a half step (1 fret). F to G is a whole step (2 frets). Every scale and chord you will learn is built from these two steps.'}],
 tryit:'On the thinnest string play fret 0, 1, then 3. Say "half step" between E and F, and "whole step" between F and G.',
 qs:[{q:'Moving up one fret is a...',o:['Half step','Whole step','Octave'],why:'One fret equals one half step.'},
  {q:'A whole step equals...',o:['2 half steps','3 half steps','12 half steps'],why:'Two half steps make a whole step.'},
  {q:'E to F is a...',o:['Half step','Whole step'],why:'There is no note between E and F.'}]},

{id:'w1d5',w:1,t:'The musical alphabet on one string',cards:[
 {x:'Let\'s walk up the A string, the second-thickest. Open, it plays A. Each fret goes up a half step.',
  fig:{fig:'fret',frets:12,marks:[[4,0,'A'],[4,1,'A♯'],[4,2,'B'],[4,3,'C'],[4,4,'C♯'],[4,5,'D'],[4,6,'D♯'],[4,7,'E'],[4,8,'F'],[4,9,'F♯'],[4,10,'G'],[4,11,'G♯'],[4,12,'A']]}},
 {x:'Rule of thumb: letters are 2 frets apart, except B to C and E to F, which are only 1 fret apart.'},
 {x:'Fret 12 brings you back to A, one octave up. You have just played all 12 notes.',
  snd:[{l:'Hear all 12 frets',notes:[45,46,47,48,49,50,51,52,53,54,55,56,57],how:'seq',tim:'guitar'}]},
 {x:'You only need to memorise the natural notes (no sharps): A at 0, B at 2, C at 3, D at 5, E at 7, F at 8, G at 10, A at 12.',
  fig:{fig:'fret',frets:12,marks:[[4,0,'A'],[4,2,'B'],[4,3,'C'],[4,5,'D'],[4,7,'E'],[4,8,'F'],[4,10,'G'],[4,12,'A']]}}],
 tryit:'Play every fret on the A string from 0 to 12, saying each note name out loud. Then try the Fretboard explorer in Tools.',
 qs:[{q:'On the A string, fret 2 is...',o:['B','A♯','C'],why:'A, A♯ at fret 1, B at fret 2.'},
  {q:'On the A string, fret 3 is...',o:['C','B','C♯'],why:'B to C is just one fret.'},
  {q:'How many frets from B to C?',o:['1','2','3'],why:'B and C are neighbours with nothing in between.'}]},

/* ---------- Week 2: the guitar as a map ---------- */
{id:'w2d1',w:2,t:'String names: E A D G B E',cards:[
 {x:'Strings are numbered from the thinnest (string 1) to the thickest (string 6). In this app, string 1 is drawn at the top, the way guitar tabs show it.',
  fig:{fig:'fret',frets:5,lab:'open'}},
 {x:'From thickest to thinnest, the open strings are E, A, D, G, B, E. A popular way to remember it: "Eddie Ate Dynamite, Good Bye Eddie."',
  snd:[{l:'Hear all six, thick to thin',notes:[40,45,50,55,59,64],how:'seq',tim:'guitar'}]},
 {x:'The two E strings are two octaves apart. Low E is string 6, high E is string 1.',snd:[{l:'Low E, high E',notes:[40,64],how:'seq',tim:'guitar'}]},
 {x:'Lessons and songs will say things like "string 5, fret 2". Now you know string 5 is the A string.'}],
 tryit:'Say each string name out loud as you pluck it, thick to thin, then thin to thick. Do it three times without looking.',
 qs:[{q:'The open strings from thick to thin are...',o:['E A D G B E','E B G D A E','A B C D E F'],why:'Eddie Ate Dynamite, Good Bye Eddie.'},
  {q:'String 1 is...',o:['The thinnest, high E','The thickest, low E','The A string'],why:'Strings are counted from the thinnest.'},
  {q:'String 5 is...',o:['A','D','B'],why:'6 is E, 5 is A, 4 is D.'}]},

{id:'w2d2',w:2,t:'Reading neck pictures and tabs',cards:[
 {x:'Pictures of the neck, like the ones in this app, show the strings as lines and the frets as bars. A dot shows where to press.',
  fig:{fig:'fret',frets:5,marks:[[1,1,'C']]}},
 {x:'Fret 0 means play the string open, without pressing. Fret 1 is the space closest to the end of the neck (the nut).'},
 {x:'Guitar tab is a text version of the same picture: six lines for the strings, string 1 on top, and numbers telling you which fret to press. A "0" on the second line means play the B string open.'},
 {x:'Tab tells you where to play but not how long each note lasts. Sheet music shows both, and you\'ll learn it in Week 5.'}],
 tryit:'Find string 2 (the B string), fret 1. That is C. Play it, then play string 2 open (B). Hear the half step.',
 qs:[{q:'Fret 0 means...',o:['Play the string open','Don\'t play it','Press fret 10'],why:'0 means no finger, just pluck.'},
  {q:'In tab, the top line is...',o:['String 1, high E','String 6, low E','The bass'],why:'Tab puts the thinnest string on top.'},
  {q:'What does tab NOT show you?',o:['How long each note lasts','Which fret to press','Which string to play'],why:'Rhythm comes from sheet music or listening.'}]},

{id:'w2d3',w:2,t:'Notes on the low E string',cards:[
 {x:'The low E string works just like the A string. Here are its natural notes.',
  fig:{fig:'fret',frets:12,marks:[[5,0,'E'],[5,1,'F'],[5,3,'G'],[5,5,'A'],[5,7,'B'],[5,8,'C'],[5,10,'D'],[5,12,'E']]}},
 {x:'E to F is only 1 fret (neighbours). After that: G at 3, A at 5, B at 7, C at 8 (another neighbour pair), D at 10, E at 12.',
  snd:[{l:'Hear them',notes:[40,41,43,45,47,48,50,52],how:'seq',tim:'guitar'}]},
 {x:'Use the dots on the neck to find your place: frets 3, 5, 7 and 9 have single dots, and 12 has a double dot. G, A, B, and an octave E land on the dots.'},
 {x:'The notes on the low E and A strings matter most, because they name most chord shapes you will learn later.'}],
 tryit:'Play G (fret 3), A (fret 5), and C (fret 8) on the low E string, saying the names. Then do the Fretboard game\'s "find it" level.',
 qs:[{q:'On the low E string, fret 5 is...',o:['A','G','B'],why:'E, F at 1, G at 3, A at 5.'},
  {q:'On the low E string, fret 1 is...',o:['F','F♯','E♯'],why:'E and F are neighbours.'},
  {q:'Which fret on low E is C?',o:['8','7','10'],why:'B is at 7, and B to C is one fret.'}]},

{id:'w2d4',w:2,t:'Same note, different places',cards:[
 {x:'On a guitar the same note can be played in more than one place. Fret 5 on the low E string is A, exactly the same as the open A string.',
  fig:{fig:'fret',frets:5,marks:[[5,5,'A'],[4,0,'A']]},snd:[{l:'Low E fret 5, then open A',notes:[45,45],how:'seq',tim:'guitar'}]},
 {x:'This works for most strings: fret 5 of one string equals the next string open.',
  fig:{fig:'fret',frets:5,marks:[[5,5,'A'],[4,5,'D'],[3,5,'G'],[1,5,'E']]}},
 {x:'The exception is the G string. Fret 4 of the G string equals the open B string.',
  fig:{fig:'fret',frets:5,marks:[[2,4,'B'],[1,0,'B']]},snd:[{l:'G string fret 4, then open B',notes:[59,59],how:'seq',tim:'guitar'}]},
 {x:'This "fret 5 rule" is also how many guitarists tune by ear, matching each string to the one above it.'}],
 tryit:'Play low E fret 5, then the open A. They should sound the same. If not, your guitar may be slightly out of tune, and tomorrow\'s lesson covers that.',
 qs:[{q:'Low E string, fret 5 sounds the same as...',o:['The open A string','The open D string','The open B string'],why:'Fret 5 matches the next string open.'},
  {q:'Which string breaks the fret 5 rule?',o:['G','A','D'],why:'G string fret 4 matches open B.'},
  {q:'A string, fret 5 is...',o:['D','E','C'],why:'It matches the open D string.'}]},

{id:'w2d5',w:2,t:'Tuning your guitar',cards:[
 {x:'Strings slowly go out of tune, so tune every time you play. Tightening a string raises its pitch, loosening lowers it.'},
 {x:'The easiest way is a tuner: a clip-on tuner or a free phone tuner app. Pluck one string, and turn its peg until the tuner shows the right letter in the middle.'},
 {x:'Tip: always tune UP to the note. If you are too high, loosen below the note first, then tighten back up. It holds tune better.'},
 {x:'Here are the six open strings to check against by ear.',fig:{fig:'fret',frets:5,lab:'open'},
  snd:[{l:'E',notes:[40],how:'seq',tim:'guitar'},{l:'A',notes:[45],how:'seq',tim:'guitar'},{l:'D',notes:[50],how:'seq',tim:'guitar'},{l:'G',notes:[55],how:'seq',tim:'guitar'},{l:'B',notes:[59],how:'seq',tim:'guitar'},{l:'E (high)',notes:[64],how:'seq',tim:'guitar'}]}],
 tryit:'Tune all six strings with a tuner app. Then check with the fret 5 rule from yesterday.',
 qs:[{q:'Tightening a string makes the pitch...',o:['Higher','Lower','Stay the same'],why:'More tension means faster vibration.'},
  {q:'It is best to tune...',o:['Up to the note','Down to the note','Only once a month'],why:'Tuning up holds better.'},
  {q:'Standard tuning, thick to thin, is...',o:['E A D G B E','E A D G C E','D A D G A D'],why:'Eddie Ate Dynamite, Good Bye Eddie.'}]},

/* ---------- Week 3: rhythm ---------- */
{id:'w3d1',w:3,t:'The beat and tempo',cards:[
 {x:'Almost all music has a steady pulse underneath it, like a heartbeat. That is the beat. It is what you tap your foot to.',
  snd:[{l:'Hear a steady beat',clicks:{bpm:80,n:8}}]},
 {x:'Tempo is how fast the beat goes, counted in beats per minute (BPM). 60 BPM is one beat each second.',
  snd:[{l:'Slow, 60 BPM',clicks:{bpm:60,n:6}},{l:'Fast, 120 BPM',clicks:{bpm:120,n:8}}]},
 {x:'A metronome clicks the beat for you. Practising with one, even slowly, is the fastest way to play in time. You have one in Tools.'},
 {x:'Playing slowly and evenly is always better than fast and messy. Speed comes by itself.'}],
 tryit:'Open the Metronome at 70 BPM. Tap your foot with it for a minute, then pluck your low E string on every click.',
 qs:[{q:'The beat is...',o:['The steady pulse you tap your foot to','How loud the song is','The highest note'],why:'It is the pulse under the music.'},
  {q:'120 BPM is ___ than 60 BPM.',o:['Twice as fast','Twice as slow','The same'],why:'Twice as many beats per minute.'},
  {q:'BPM stands for...',o:['Beats per minute','Bars per measure','Bass pitch marker'],why:'It counts beats in one minute.'}]},

{id:'w3d2',w:3,t:'Bars and counting to 4',cards:[
 {x:'Beats are grouped into small boxes called bars (or measures). Most songs have 4 beats in each bar.',
  fig:{fig:'beats',rows:[['Bar 1',[1,1,1,1]],['Bar 2',[1,1,1,1]]]}},
 {x:'Musicians count "1, 2, 3, 4, 1, 2, 3, 4". Beat 1 is the strongest. It feels like the start of each bar.',
  snd:[{l:'Hear it counted',clicks:{bpm:90,n:8,acc:4}}]},
 {x:'This is written as 4/4 and called "four-four time". Some songs, like waltzes, count to 3 instead (3/4).',
  snd:[{l:'4/4 time',clicks:{bpm:100,n:8,acc:4}},{l:'3/4 time',clicks:{bpm:100,n:9,acc:3}}]},
 {x:'Next time you hear a song, try counting along "1, 2, 3, 4". You\'ll often feel a chord change land on beat 1.'}],
 tryit:'Put on a song you like and count "1, 2, 3, 4" out loud along with it. Try to find where beat 1 is.',
 qs:[{q:'A bar (measure) is...',o:['A group of beats','One single note','A type of chord'],why:'Beats are grouped into bars.'},
  {q:'In 4/4 time, how many beats are in a bar?',o:['4','3','8'],why:'The top 4 means four beats.'},
  {q:'Which beat usually feels strongest?',o:['Beat 1','Beat 4','They are all the same'],why:'Beat 1 starts the bar.'}]},

{id:'w3d3',w:3,t:'How long notes last',cards:[
 {x:'Notes can last for different numbers of beats. In 4/4 time, these are the main lengths.',
  fig:{fig:'beats',rows:[['Whole note, 4 beats',[4]],['Half notes, 2 beats',[2,2]],['Quarter notes, 1 beat',[1,1,1,1]],['Eighth notes, half a beat',[.5,.5,.5,.5,.5,.5,.5,.5]]]}},
 {x:'Each length is half the one before it. Like cutting a pizza: 1 whole, 2 halves, 4 quarters, 8 eighths.',
  snd:[{l:'Whole',rhy:{bpm:80,beats:[4]}},{l:'Halves',rhy:{bpm:80,beats:[2,2]}},{l:'Quarters',rhy:{bpm:80,beats:[1,1,1,1]}},{l:'Eighths',rhy:{bpm:80,beats:[.5,.5,.5,.5,.5,.5,.5,.5]}}]},
 {x:'Eighth notes are counted "1 and 2 and 3 and 4 and". The numbers land on the beat, the "ands" fall exactly between.',
  snd:[{l:'1 and 2 and...',rhy:{bpm:70,beats:[.5,.5,.5,.5,.5,.5,.5,.5]}}]},
 {x:'Mixing lengths makes a rhythm. This one goes quarter, quarter, half.',fig:{fig:'beats',rows:[['A rhythm',[1,1,2]]]},snd:[{l:'Hear it',rhy:{bpm:80,beats:[1,1,2]}}]}],
 tryit:'With the metronome at 70, pluck the open A string: 4 bars of quarter notes, then 4 bars of eighths ("1 and 2 and").',
 qs:[{q:'A whole note lasts...',o:['4 beats','1 beat','2 beats'],why:'It fills a whole 4/4 bar.'},
  {q:'How many eighth notes fit in one beat?',o:['2','4','1'],why:'Eighths are half a beat each.'},
  {q:'Two half notes equal...',o:['One whole note','One quarter note','Eight beats'],why:'2 + 2 = 4 beats.'}]},

{id:'w3d4',w:3,t:'Rests: counting silence',cards:[
 {x:'Silence is part of music too. A rest is a moment of silence with an exact length, just like a note.'},
 {x:'Every note length has a matching rest: whole rest (4 beats), half rest (2), quarter rest (1), eighth rest (half a beat). Grey boxes below are rests.',
  fig:{fig:'beats',rows:[['Note, rest, note, rest',[1,-1,1,-1]],['Half note, half rest',[2,-2]]]},
  snd:[{l:'Hear it',rhy:{bpm:80,beats:[1,-1,1,-1]}}]},
 {x:'Keep counting through a rest. The beat never stops, you just don\'t play.',
  fig:{fig:'beats',rows:[['Play on 1, 2, 3, rest on 4',[1,1,1,-1]]]},snd:[{l:'Hear it',rhy:{bpm:80,beats:[1,1,1,-1,1,1,1,-1]}}]},
 {x:'To silence a guitar string for a rest, lightly touch it with your palm or loosen your finger. You will practise that over the coming weeks.'}],
 tryit:'Metronome at 70: pluck on beats 1, 2 and 3, and mute the string on beat 4 by touching it. Keep counting out loud.',
 qs:[{q:'A rest means...',o:['Silence for a set number of beats','Stop the song','Play louder'],why:'Rests are timed silence.'},
  {q:'During a rest you should...',o:['Keep counting the beat','Stop counting','Speed up'],why:'The beat goes on through silence.'},
  {q:'A quarter rest lasts...',o:['1 beat','4 beats','Half a beat'],why:'Same as a quarter note.'}]},

{id:'w3d5',w:3,t:'Strumming in time',cards:[
 {x:'Strumming is brushing across the strings with a pick or your fingers. The simplest pattern is one down-strum on every beat.',
  fig:{fig:'beats',rows:[['Down on each beat',[1,1,1,1]]]},snd:[{l:'Hear it',rhy:{bpm:70,beats:[1,1,1,1],strum:1}}]},
 {x:'Next, add up-strums between the beats: down on the numbers, up on the "ands". Your hand keeps moving down-up like a pendulum.',
  fig:{fig:'beats',rows:[['Down up down up...',[.5,.5,.5,.5,.5,.5,.5,.5]]]},snd:[{l:'Hear it',rhy:{bpm:70,beats:[.5,.5,.5,.5,.5,.5,.5,.5],strum:1}}]},
 {x:'Tip: keep your strumming hand moving all the time, even when you skip a strum. That keeps you in time.'},
 {x:'Start slow, around 60 BPM, with the metronome. Even strums at a slow speed sound great.'}],
 tryit:'Metronome at 60. Mute the strings lightly with your fretting hand and strum down on every beat for 1 minute, then down-up for 1 minute.',
 qs:[{q:'In a down-up pattern, up-strums fall on...',o:['The "ands"','The numbers','Only beat 4'],why:'Down on 1, 2, 3, 4; up on the ands.'},
  {q:'Your strumming hand should...',o:['Keep moving steadily','Stop between strums','Move only on beat 1'],why:'A steady pendulum keeps time.'},
  {q:'A good speed to start strumming practice is about...',o:['60 BPM','160 BPM','200 BPM'],why:'Slow and even first.'}]},

/* ---------- Week 4: chords ---------- */
{id:'w4d1',w:4,t:'What is a chord?',cards:[
 {x:'A chord is three or more notes played at the same time. On guitar, strumming several strings while pressing a shape plays a chord.',
  snd:[{l:'C, E, G one by one',notes:[60,64,67],how:'seq'},{l:'All together',notes:[60,64,67],how:'chord'}]},
 {x:'The simplest chord is a triad: three notes, each skipping one letter. C, (skip D), E, (skip F), G.',
  fig:{fig:'keys',from:60,oct:1,lab:'white',hl:[60,64,67]}},
 {x:'The first note is the root. It gives the chord its name. C, E and G make a C chord.'},
 {x:'On guitar a chord might use 5 or 6 strings, but it\'s still built from those three notes, some of them doubled in different octaves.',
  snd:[{l:'C chord on guitar',notes:[48,52,55,60,64],how:'strum',tim:'guitar'}]}],
 tryit:'Pluck these one by one: A string fret 3 (C), D string fret 2 (E), open G string (G). Then strum the three together. That\'s a mini C chord.',
 qs:[{q:'A chord is...',o:['Three or more notes at once','One note held long','A fast scale'],why:'Notes sounding together.'},
  {q:'The root of a chord...',o:['Gives the chord its name','Is always the highest note','Is silent'],why:'C is the root of a C chord.'},
  {q:'C, E and G make...',o:['A C chord','A G chord','An E chord'],why:'C is the root.'}]},

{id:'w4d2',w:4,t:'Major and minor',cards:[
 {x:'Chords have moods. Major chords sound bright and happy. Minor chords sound darker and sadder.',
  snd:[{l:'C major',notes:[60,64,67],how:'chord'},{l:'C minor',notes:[60,63,67],how:'chord'}]},
 {x:'The difference is just one note, the middle one (the 3rd). In a minor chord it is one half step lower.',
  fig:{fig:'keys',from:60,oct:1,lab:'all',hl:[60,63,64,67]},snd:[{l:'Major, then minor',notes:[64,63],how:'seq'}]},
 {x:'Listen to more pairs and feel the mood change.',snd:[{l:'A major',notes:[57,61,64],how:'chord'},{l:'A minor',notes:[57,60,64],how:'chord'},{l:'E major',notes:[52,56,59],how:'chord'},{l:'E minor',notes:[52,55,59],how:'chord'}]},
 {x:'You already have the Chords game in Play. It trains exactly this: bright or dark?'}],
 tryit:'Play the Chords game for 5 minutes. Say "bright" or "dark" out loud before you tap.',
 qs:[{q:'A minor chord usually sounds...',o:['Darker, sadder','Brighter, happier','Exactly like major'],why:'Minor is the darker sound.'},
  {q:'Major and minor differ by...',o:['One note, the middle one','All three notes','Only the volume'],why:'The 3rd drops a half step.'},
  {q:'In minor, the middle note is...',o:['One half step lower','One half step higher','An octave higher'],why:'C-E-G becomes C-E♭-G.'}]},

{id:'w4d3',w:4,t:'Reading chord names',cards:[
 {x:'A capital letter alone means a major chord. "A" means A major. "G" means G major.'},
 {x:'A small "m" after the letter means minor. "Am" is A minor, "Em" is E minor.'},
 {x:'A sharp or flat can be part of the name: "F♯m" is F sharp minor, "B♭" is B flat major.'},
 {x:'You will also see numbers like "G7" or "Cmaj7". They add an extra note for extra colour. We\'ll meet those later. Major and minor come first.'}],
 tryit:'Look up the chords of a song you like (search the song name plus "chords"). Find which are major and which are minor.',
 qs:[{q:'"Em" means...',o:['E minor','E major','E seventh'],why:'Small m means minor.'},
  {q:'"D" on its own means...',o:['D major','D minor','The note D only'],why:'A letter alone is major.'},
  {q:'"F♯m" is...',o:['F sharp minor','F sharp major','F minor'],why:'♯ is part of the root, m means minor.'}]},

{id:'w4d4',w:4,t:'Your first chords: A, D, E',cards:[
 {x:'A major. Chord pictures show the strings standing up: thick low E on the left, thin high E on the right. Numbers are fingers (1 = index). Press strings 4, 3 and 2 at fret 2. × means don\'t play that string, ○ means play it open.',
  fig:{fig:'chord',c:'A'},snd:[{l:'Strum A',notes:[45,52,57,61,64],how:'strum',tim:'guitar'}]},
 {x:'D major. A small triangle shape: G string fret 2, B string fret 3, high E string fret 2. Only strum the top 4 strings.',
  fig:{fig:'chord',c:'D'},snd:[{l:'Strum D',notes:[50,57,62,66],how:'strum',tim:'guitar'}]},
 {x:'E major. A string fret 2, D string fret 2, G string fret 1. Strum all six strings.',
  fig:{fig:'chord',c:'E'},snd:[{l:'Strum E',notes:[40,47,52,56,59,64],how:'strum',tim:'guitar'}]},
 {x:'Press with your fingertips just behind the fret, not on top of it. If a string buzzes or sounds dead, press a little harder or adjust that finger.'}],
 tryit:'Make each chord, then pluck each string one at a time to check it rings clearly. Then try 1 minute of A to D in the One-minute changes tool.',
 qs:[{q:'How many strings do you press at fret 2 for A major?',o:['3','1','6'],why:'Strings 4, 3 and 2.'},
  {q:'For D major you strum...',o:['The top 4 strings','All 6 strings','Only the low E'],why:'D starts from the open D string.'},
  {q:'Where should your fingertip press?',o:['Just behind the fret','Right on top of the metal fret','In the middle of the neck'],why:'Just behind the fret needs the least pressure.'}]},

{id:'w4d5',w:4,t:'Why A, D and E go together',cards:[
 {x:'A, D and E are a family. In the key of A, they are chords I, IV and V: built on the 1st, 4th and 5th notes of the A scale.'},
 {x:'This three-chord family powers thousands of songs: blues, rock and roll, country and pop.',
  snd:[{l:'Hear A, D, E, A',notes:[45,52,57,61,64],how:'prog',prog:[[45,52,57,61,64],[50,57,62,66],[40,47,52,56,59,64],[45,52,57,61,64]],tim:'guitar'}]},
 {x:'The V chord (E) pulls back home to the I chord (A). That "going home" feeling is the heart of most music.',
  snd:[{l:'E, then A',notes:[0],how:'prog',prog:[[40,47,52,56,59,64],[45,52,57,61,64]],tim:'guitar'}]},
 {x:'Every key has its own I, IV and V. In G, they are G, C and D. Learning one family gets you playing real songs.'}],
 tryit:'Strum A for 4 beats, D for 4, E for 4, A for 4. Go slow and loop it. You\'re playing a real song structure.',
 qs:[{q:'In the key of A, the I, IV and V chords are...',o:['A, D, E','A, B, C','C, F, G'],why:'1st, 4th and 5th notes of the A scale.'},
  {q:'The V chord tends to pull back to...',o:['The I chord','The IV chord','Silence'],why:'V to I feels like going home.'},
  {q:'In the key of G, the I, IV and V chords are...',o:['G, C, D','G, A, B','G, D, E'],why:'1st, 4th and 5th notes of the G scale.'}]}
];
