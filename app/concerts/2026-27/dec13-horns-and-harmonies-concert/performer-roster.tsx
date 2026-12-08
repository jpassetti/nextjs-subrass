import styles from "./performer-roster.module.scss";

const ensembles = [
 {
  name: "Syracuse University Brass Ensemble",
  leadership: ["Dr. James T. Spencer, co-director", "Craig Elwood G’90, co-director", "Corey Riley, assistant director"],
  sections: {
   Trumpets: [
    "Bert Bookhout", "Ryan Coburn", "Craig Elwood G’90", "Joe Falciatano", "Zoe Fragapane", "Anthony Garvey",
    "Noelle Garvey", "Gary La Point ’79, G’87, G’17, G’24", "Jennifer Linney ’83", "Herm Matlock", "Jeff Passetti ’04",
    "Cori Patterson", "Louise Prince", "Scott Shyne", "Lee Turner", "Peter Vanable",
   ],
   "French horns": ["Mary Coburn", "Parker Goodrum", "Benjamin Levy", "Michael Sponsler", "Audrey Turner", "Pat Votra", "Karen Wickert"],
   Trombones: ["Elliott Borden", "Jay Brenner", "Clifford Crain", "James Greenwald", "Doug Reicher G’78", "Jon Rossi ’03, G’05"],
   "Euphonium and baritones": ["Eileen Allen", "Mark Anderson", "Maria Hare", "Warren Lucas", "Corey Riley"],
   Tubas: ["Jon Bergman", "Matthew Patterson", "Matthew Rossi ’02, G’04", "Ray Sturge ’80, G’87"],
   Percussion: ["Joe Fiumano", "Mary Kasprzyk ’03", "Michael Tyszko L’15", "James T. Spencer"],
  },
 },
 {
  name: "Spirit of Syracuse Chorus",
  leadership: ["Alicia Caron, co-director", "Sky Harris, co-director"],
  sections: {
   Tenors: ["Macenzie Bigness", "Helen Bravi", "Ashley Coggen", "Melanie Kiehl", "Donna Komrowski", "Julie Sul", "Judi Thomas", "Denise Weinberger"],
   Leads: [
    "Jennifer Ames", "Kathy Argiro", "Samantha Barley", "Alicia Caron", "Karla Chun", "Beth Clark", "Mary Connelly", "Karen Hartz",
    "Mia Humphrey", "Cindy Johnson", "Amy Kemp", "Amy Manley", "Emma Martin", "Julie Martin", "Patsy Nash Jones", "Rachel Nave",
    "Jennifer Parke-Marriner", "Gabi Reynolds", "Paula Smith", "Barbara Soper", "Meridith Styer", "Michelle Sun", "Kristina Valentino", "Monica Zallo",
   ],
   Baritones: [
    "Hilda Blevins", "Cynthia Foster", "Cheryl Given", "Laura Hard af Segerstad", "Melissa LaFlamme", "Pat McMonagle", "Jessica Montena",
    "Laurie Orlando", "Kazmira Pitzrick", "Amanda Reynolds", "Rhiannon Riley", "Deb Saucke", "Molly Scuderi", "Heather Sheridan",
    "Allison Strang", "Cassia Suslik", "Catrina Tulowiecki", "Kathy Valentino", "Paulette Young", "Kathryn Zubal-Storrings",
   ],
   Basses: [
    "Margaret Barnhart", "Patricia Bigelow", "Lexi Bruening", "Meghan Chiumento", "Kay Crawford", "Eileen Culotti", "Jill Doss", "Carlene Gleason",
    "Briana Goodwin-Haines", "Sky Harris", "Janet Harrison", "Mary Hutchins", "Evelyn Langenstein", "Lori Manton", "Jill McAndrew", "Holly Reid",
    "Natalie Roane", "Lee Romanyk", "Susan Sanna", "Katie Sheerin", "Lori Tape", "Pamela Tracy", "Cindy Tzetzis", "Barbara Wright",
   ],
  },
 },
 {
  name: "Harmonic Collective Chorus",
  leadership: ["Sky Harris, director", "Keith Edwards, president"],
  sections: {
   Tenors: ["Rob Billings", "Aaron Casper", "Bill Farewell", "Richard Harris"],
   Leads: ["Dan Austin", "Ben Casper", "Gene Evans", "Sagan Harris", "Keith Huynh", "Marty Olschewski", "Mike Rice", "Eric Robinson", "Alan Weinberger"],
   Baritones: ["Rick Collins", "Ken Figliozzi", "Will Ferguson", "Thomas Keeping", "Jack Lombardi", "Ben May", "Al Weitz"],
   Basses: ["James Barnett", "Antonio Devereaux", "Keith Edwards", "Dan Ferguson", "Dan LaCombe", "David Mallen"],
  },
 },
];

export default function PerformerRoster() {
 return (
  <div className={styles.roster}>
   {ensembles.map(({ name, leadership, sections }) => (
    <details key={name}>
     <summary>{name}</summary>
     <div className={styles.members}>
      <ul role="list" className={styles.leadership}>
       {leadership.map(person => <li key={person}>{person}</li>)}
      </ul>
      {Object.entries(sections).map(([section, names]) => names && (
       <section key={section}>
        <h3>{section}</h3>
        <ul role="list" className={styles.names}>
         {names.map(person => <li key={person}>{person}</li>)}
        </ul>
       </section>
      ))}
     </div>
    </details>
   ))}
   <details>
    <summary>Special Guests</summary>
    <div className={styles.members}>
     <ul role="list" className={styles.names}>
      <li>Bruce Paulsen, emcee</li>
      <li>Jon Bergman, piano and organ</li>
     </ul>
    </div>
   </details>
  </div>
 );
}
