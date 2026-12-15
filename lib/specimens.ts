export type SpecimenId =
  | "dna"
  | "protein"
  | "cell"
  | "neuron"
  | "mitochondrion"
  | "ribosome"
  | "virus"
  | "chloroplast";

export type SpecimenCategory =
  | "Molecular Genetics"
  | "Structural Biology"
  | "Cellular Biology"
  | "Neurobiology"
  | "Bioenergetics"
  | "Virology";

export interface SpecimenHotspot {
  id: string;
  name: string;
  position: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPos: [number, number, number];
  structure: string;
  function: string;
  significance: string;
  relatedConcepts: string[];
}

export interface SpecimenQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SpecimenComparison {
  title: string;
  leftLabel: string;
  rightLabel: string;
  rows: { feature: string; left: string; right: string }[];
}

export interface Specimen {
  id: SpecimenId;
  number: string;
  name: string;
  scientificName: string;
  category: SpecimenCategory;
  shortPrompt: string;
  accentHex: string;
  modelAccuracyNote: string;
  overview: string;
  functionSummary: string;
  significanceSummary: string;
  relatedConcepts: string[];
  furtherReadingTags: string[];
  defaultCamera: [number, number, number];
  hotspots: SpecimenHotspot[];
  quiz: SpecimenQuiz;
  comparison?: SpecimenComparison;
}

export const SPECIMENS: Specimen[] = [
  {
    id: "dna",
    number: "01",
    name: "DNA Double Helix",
    scientificName: "Deoxyribonucleic Acid (Canonical B-DNA)",
    category: "Molecular Genetics",
    shortPrompt: "Explore the molecular architecture of life.",
    accentHex: "#C28E54",
    modelAccuracyNote:
      "Educational B-DNA geometry (~10.5 base pairs per helical turn with asymmetric 140° major and minor grooves). Electron-density particle cloud is stylized for depth.",
    overview:
      "DNA is the hereditary polymer encoding biological instructions across cellular life. Two antiparallel polynucleotide strands wind around a shared helical axis, protecting chemical sequence information inside a hydrophilic exterior.",
    functionSummary:
      "Stores long-term genetic information, serves as the template for semi-conservative replication, and directs RNA synthesis during transcription.",
    significanceSummary:
      "Complementary base pairing enables faithful inheritance across generations while permitting controlled mutation and evolution.",
    relatedConcepts: ["Replication", "Transcription", "CRISPR-Cas9", "Epigenetics", "Genomics", "Sequencing"],
    furtherReadingTags: ["CRISPR", "Genetics", "Bioinformatics"],
    defaultCamera: [0, 0.3, 10.8],
    hotspots: [
      {
        id: "backbone",
        name: "Sugar-Phosphate Backbone",
        position: [1.45, 2.2, 0.5],
        cameraTarget: [0.8, 1.8, 0],
        cameraPos: [4.2, 2.5, 6.2],
        structure:
          "Alternating deoxyribose 5-carbon sugars linked by covalent 3′→5′ phosphodiester bonds along the outer helical rails.",
        function:
          "Provides structural stability and a negatively charged exterior that interacts with histones and aqueous cellular environments.",
        significance:
          "Protects the interior nucleotide sequence from chemical cleavage while giving enzymes a uniform mechanical track.",
        relatedConcepts: ["Phosphodiester Bond", "5′ & 3′ Polarity", "DNA Ligase"],
      },
      {
        id: "base-pairs",
        name: "Complementary Base Pairs (A–T, G–C)",
        position: [0.1, 0.4, 0.35],
        cameraTarget: [0, 0.4, 0],
        cameraPos: [0.5, 0.6, 5.8],
        structure:
          "Planar nitrogenous bases stacked perpendicularly inside the helix: purines (Adenine, Guanine) pair exclusively with pyrimidines (Thymine, Cytosine).",
        function:
          "Encodes digital genetic sequence information while maintaining a constant ~2 nm helical diameter.",
        significance:
          "Base complementarity allows either strand to act as an exact template for synthesizing its partner during replication.",
        relatedConcepts: ["Chargaff's Rules", "Hydrogen Bonding", "Base Stacking"],
      },
      {
        id: "major-groove",
        name: "Major & Minor Grooves",
        position: [-1.25, -0.8, 0.9],
        cameraTarget: [-0.5, -0.8, 0],
        cameraPos: [-4.5, -0.6, 5.6],
        structure:
          "Asymmetric glycosidic bond angles (~140°) create a wide major groove and a narrower minor groove spiraling along the helix.",
        function:
          "Exposes unique patterns of hydrogen-bond donors and acceptors on the base-pair edges without unwinding the duplex.",
        significance:
          "Transcription factors and CRISPR-associated complexes read specific DNA sequences primarily through the information-rich major groove.",
        relatedConcepts: ["Transcription Factors", "DNA-Protein Recognition", "Chromatin"],
      },
      {
        id: "antiparallel",
        name: "Antiparallel 5′ → 3′ Strands",
        position: [1.1, -2.5, -0.4],
        cameraTarget: [0.3, -2.2, 0],
        cameraPos: [3.8, -2.1, 6.4],
        structure:
          "One strand runs 5′-phosphate to 3′-hydroxyl while the complementary strand runs in the opposite 3′ to 5′ orientation.",
        function:
          "Dictates continuous leading-strand synthesis and discontinuous lagging-strand Okazaki fragments during replication.",
        significance:
          "All known DNA polymerases synthesize exclusively in the 5′→3′ direction, shaping the entire enzymology of genome maintenance.",
        relatedConcepts: ["DNA Polymerase", "Okazaki Fragments", "Leading & Lagging Strands"],
      },
    ],
    quiz: {
      question: "How many hydrogen bonds stabilize a canonical Guanine–Cytosine (G–C) base pair compared to Adenine–Thymine (A–T)?",
      options: [
        "G–C forms 3 hydrogen bonds; A–T forms 2 hydrogen bonds",
        "G–C forms 2 hydrogen bonds; A–T forms 3 hydrogen bonds",
        "Both pairs form exactly 2 hydrogen bonds",
      ],
      correctIndex: 0,
      explanation:
        "Guanine and Cytosine form three hydrogen bonds, making GC-rich DNA regions thermally more stable (higher melting temperature) than AT-rich regions, which form two.",
    },
    comparison: {
      title: "Canonical B-DNA vs. Single-Stranded RNA",
      leftLabel: "B-DNA",
      rightLabel: "RNA",
      rows: [
        { feature: "Pentose Sugar", left: "2′-Deoxyribose (lacks 2′-OH)", right: "Ribose (reactive 2′-OH group)" },
        { feature: "Pyrimidine Base", left: "Thymine (T)", right: "Uracil (U)" },
        { feature: "Typical Structure", left: "Double-stranded B-helix", right: "Single-stranded with hairpins & folds" },
        { feature: "Primary Role", left: "Long-term archival genome", right: "Transcription, translation & catalysis" },
      ],
    },
  },
  {
    id: "protein",
    number: "02",
    name: "Protein Structure",
    scientificName: "Polypeptide Fold (Alpha/Beta Domain Model)",
    category: "Structural Biology",
    shortPrompt: "Discover how amino acid chains fold into molecular machines.",
    accentHex: "#B59C7A",
    modelAccuracyNote:
      "Simplified educational ribbon abstraction illustrating alpha-helical and beta-sheet secondary motifs. Refer to RCSB PDB entries for experimental atomic coordinates.",
    overview:
      "Proteins are linear polymers of 20 canonical amino acids that spontaneously or chaperone-assisted fold into precise three-dimensional architectures governing nearly every cellular reaction.",
    functionSummary:
      "Catalyzes biochemical reactions as enzymes, transduces signals, transports molecules, and constructs cellular scaffolds.",
    significanceSummary:
      "A protein's three-dimensional fold directly determines its biological function; misfolding underlies numerous neurodegenerative and metabolic diseases.",
    relatedConcepts: ["Protein Folding", "AlphaFold", "Enzyme Kinetics", "Cryo-EM", "Allostery"],
    furtherReadingTags: ["Proteomics", "Bioinformatics"],
    defaultCamera: [0, 0.5, 9.6],
    hotspots: [
      {
        id: "alpha-helix",
        name: "Alpha Helix (Secondary Structure)",
        position: [-1.4, 1.2, 0.6],
        cameraTarget: [-1.2, 1.0, 0],
        cameraPos: [-4.2, 1.8, 5.4],
        structure:
          "Right-handed coiled polypeptide backbone stabilized by intra-chain hydrogen bonds between residue i and residue i+4.",
        function:
          "Forms rigid structural rods, transmembrane spans, and DNA-binding recognition helices.",
        significance:
          "Side chains project outward from the helix core, enabling amphipathic interactions with membranes and solvents.",
        relatedConcepts: ["Hydrogen Bonding", "Ramachandran Plot", "Transmembrane Domains"],
      },
      {
        id: "beta-sheet",
        name: "Beta-Pleated Sheet",
        position: [1.3, -0.3, 0.4],
        cameraTarget: [1.1, -0.3, 0],
        cameraPos: [4.4, 0.3, 5.2],
        structure:
          "Extended polypeptide strands aligned side-by-side (parallel or antiparallel) connected by inter-strand backbone hydrogen bonds.",
        function:
          "Creates stable hydrophobic cores, beta-barrels, and immunoglobulin-fold recognition surfaces.",
        significance:
          "Provides high tensile strength in structural proteins while aberrant cross-beta aggregation forms amyloid fibrils.",
        relatedConcepts: ["Antiparallel Strands", "Beta-Barrel", "Amyloid Fibrils"],
      },
      {
        id: "active-site",
        name: "Catalytic Active Site",
        position: [0.05, 0.25, 0.9],
        cameraTarget: [0, 0.2, 0.4],
        cameraPos: [0.8, 0.6, 4.8],
        structure:
          "A three-dimensional cleft formed by amino acid residues brought close together by tertiary folding despite being distant in sequence.",
        function:
          "Binds specific substrates and stabilizes the chemical transition state to lower activation energy.",
        significance:
          "Explains why a single point mutation in an active-site pocket can abolish or invert enzyme specificity.",
        relatedConcepts: ["Transition State", "Induced Fit", "Enzyme Catalysis"],
      },
    ],
    quiz: {
      question: "Which chemical interaction primarily stabilizes secondary structures such as alpha helices and beta sheets?",
      options: [
        "Hydrogen bonds along the polypeptide backbone (C=O and N–H)",
        "Disulfide bridges between cysteine side chains",
        "Ionic bonds exclusively between basic residues",
      ],
      correctIndex: 0,
      explanation:
        "Both alpha helices and beta sheets are stabilized by regular patterns of backbone-to-backbone hydrogen bonds between carbonyl oxygens and amide hydrogens.",
    },
    comparison: {
      title: "Alpha Helix vs. Beta Sheet",
      leftLabel: "Alpha Helix",
      rightLabel: "Beta Sheet",
      rows: [
        { feature: "Geometry", left: "Right-handed spiral (~3.6 residues/turn)", right: "Extended pleated strands" },
        { feature: "H-Bond Pattern", left: "Local intra-chain (i to i+4)", right: "Inter-strand across distant segments" },
        { feature: "Side-Chain Orientation", left: "Projects radially outward", right: "Alternates above and below sheet plane" },
      ],
    },
  },
  {
    id: "cell",
    number: "03",
    name: "Eukaryotic Cell",
    scientificName: "Compartmentalized Eukaryotic Architecture",
    category: "Cellular Biology",
    shortPrompt: "Step inside the membrane-bound machinery of complex life.",
    accentHex: "#8AA89B",
    modelAccuracyNote:
      "Simplified educational cutaway model. Organelle proportions are enlarged for visual clarity rather than exact cellular crowding scale.",
    overview:
      "Eukaryotic cells partition biochemical tasks into specialized membrane-bound organelles, enabling simultaneous transcription, protein secretion, energy conversion, and intracellular transport.",
    functionSummary:
      "Maintains homeostasis, synthesizes macromolecules, responds to extracellular cues, and divides via mitosis.",
    significanceSummary:
      "Internal compartmentalization enabled the evolution of multicellular tissues, organs, and complex physiological specialization.",
    relatedConcepts: ["Endomembrane System", "Organelles", "Signal Transduction", "Cell Cycle"],
    furtherReadingTags: ["Synthetic Bio", "Genetics"],
    defaultCamera: [0, 1.4, 9.8],
    hotspots: [
      {
        id: "plasma-membrane",
        name: "Plasma Membrane",
        position: [2.5, 0.2, 0.4],
        cameraTarget: [1.8, 0.1, 0],
        cameraPos: [5.8, 1.2, 5.2],
        structure:
          "Fluid phospholipid bilayer embedded with cholesterol, ion channels, transporters, and glycoprotein receptors.",
        function:
          "Forms a selectively permeable barrier regulating nutrient uptake, waste export, and external signaling.",
        significance:
          "Establishes the electrochemical gradients essential for cellular survival and intercellular communication.",
        relatedConcepts: ["Phospholipid Bilayer", "Membrane Proteins", "Endocytosis"],
      },
      {
        id: "nucleus",
        name: "Nucleus & Nucleolus",
        position: [0, 0.35, 0.3],
        cameraTarget: [0, 0.3, 0],
        cameraPos: [1.6, 1.4, 5.0],
        structure:
          "Double-membrane nuclear envelope perforated by nuclear pore complexes enclosing chromosomal chromatin and the dense nucleolus.",
        function:
          "Houses genomic DNA, coordinates transcription and mRNA splicing, and assembles ribosomal subunits in the nucleolus.",
        significance:
          "Separating transcription from cytoplasmic translation enables sophisticated post-transcriptional gene regulation.",
        relatedConcepts: ["Chromatin", "Nuclear Pores", "mRNA Splicing"],
      },
      {
        id: "er-golgi",
        name: "Endoplasmic Reticulum & Golgi",
        position: [-1.4, -0.5, 0.8],
        cameraTarget: [-1.1, -0.4, 0.3],
        cameraPos: [-4.2, 0.8, 5.0],
        structure:
          "Continuous folded membrane cisternae (rough ER with ribosomes, smooth ER, and stacked Golgi sacs).",
        function:
          "Folds, glycosylates, sorts, and packages secretory and membrane proteins into transport vesicles.",
        significance:
          "Acts as the cell's quality-control and logistics network for secreted hormones, antibodies, and receptors.",
        relatedConcepts: ["Vesicular Transport", "Glycosylation", "Secretory Pathway"],
      },
    ],
    quiz: {
      question: "Which organelle modifies, sorts, and packages proteins arriving from the endoplasmic reticulum for secretion?",
      options: ["Golgi apparatus", "Lysosome", "Peroxisome"],
      correctIndex: 0,
      explanation:
        "The Golgi apparatus receives vesicles from the ER at its cis face, performs glycosylation and sorting, and dispatches cargo from its trans face.",
    },
    comparison: {
      title: "Eukaryotic vs. Prokaryotic Cells",
      leftLabel: "Eukaryotic Cell",
      rightLabel: "Prokaryotic Cell",
      rows: [
        { feature: "Genome Housing", left: "Membrane-bound nucleus", right: "Unenclosed cytoplasmic nucleoid" },
        { feature: "Organelles", left: "Mitochondria, ER, Golgi, lysosomes", right: "No membrane-bound organelles" },
        { feature: "Typical Diameter", left: "10 – 100 µm", right: "0.5 – 5 µm" },
      ],
    },
  },
  {
    id: "neuron",
    number: "04",
    name: "Neuron",
    scientificName: "Multipolar Excitable Neural Cell",
    category: "Neurobiology",
    shortPrompt: "Trace bioelectrical signaling across synaptic architecture.",
    accentHex: "#C28E54",
    modelAccuracyNote:
      "Educational structural model of a myelinated multipolar neuron. Axon length is compressed for interactive viewing.",
    overview:
      "Neurons are polarized excitable cells specialized to receive chemical inputs, integrate graded potentials, fire all-or-none action potentials, and transmit signals across synapses.",
    functionSummary:
      "Converts synaptic stimuli into high-speed electrical impulses and neurotransmitter release across neural circuits.",
    significanceSummary:
      "Interconnected networks of billions of neurons generate perception, motor coordination, memory, and cognition.",
    relatedConcepts: ["Action Potential", "Saltatory Conduction", "Synaptic Plasticity", "Neurotransmitters"],
    furtherReadingTags: ["Genetics", "Bioinformatics"],
    defaultCamera: [0, 0.6, 10.6],
    hotspots: [
      {
        id: "dendrites",
        name: "Dendrites & Soma",
        position: [-2.6, 0.7, 0.2],
        cameraTarget: [-2.4, 0.5, 0],
        cameraPos: [-3.5, 1.5, 5.5],
        structure:
          "Branched dendritic arbors studded with postsynaptic spines converging onto the metabolic cell body (soma).",
        function:
          "Receives excitatory and inhibitory neurotransmitter signals from upstream neurons and integrates membrane voltage.",
        significance:
          "Dynamic remodeling of dendritic spines is a physical substrate of learning and memory.",
        relatedConcepts: ["Postsynaptic Receptors", "Dendritic Spines", "Spatial Summation"],
      },
      {
        id: "myelin",
        name: "Myelin Sheath & Nodes of Ranvier",
        position: [0.6, 0.0, 0.25],
        cameraTarget: [0.6, 0, 0],
        cameraPos: [0.8, 0.9, 5.4],
        structure:
          "Insulating lipid-rich myelin wraps produced by oligodendrocytes or Schwann cells, interrupted by uninsulated Nodes of Ranvier.",
        function:
          "Prevents ionic current leakage and concentrates voltage-gated Na+ channels at nodes for rapid saltatory conduction.",
        significance:
          "Increases conduction velocity up to 100-fold while drastically reducing metabolic energy expenditure.",
        relatedConcepts: ["Saltatory Conduction", "Voltage-Gated Na+ Channels", "Demyelination"],
      },
      {
        id: "synapse",
        name: "Axon Terminals & Synapse",
        position: [3.2, -0.2, 0.2],
        cameraTarget: [3.0, -0.2, 0],
        cameraPos: [4.2, 0.8, 5.0],
        structure:
          "Branched presynaptic boutons packed with neurotransmitter-filled synaptic vesicles positioned across a ~20 nm synaptic cleft.",
        function:
          "Depolarization opens voltage-gated Ca2+ channels, triggering vesicle fusion and neurotransmitter release.",
        significance:
          "Chemical synapses allow signal amplification, modulation, and pharmacological intervention.",
        relatedConcepts: ["SNARE Complex", "Calcium Influx", "Neurotransmitters"],
      },
    ],
    quiz: {
      question: "What causes the rapid jumping of action potentials between Nodes of Ranvier along a myelinated axon?",
      options: [
        "Saltatory conduction enabled by myelin insulation and clustered Na+ channels",
        "Direct diffusion of neurotransmitter molecules inside the myelin sheath",
        "Continuous passive conduction without ion channels",
      ],
      correctIndex: 0,
      explanation:
        "Myelin insulates internodal segments so depolarization spreads electrotonically to each Node of Ranvier, where dense voltage-gated Na+ channels regenerate the spike.",
    },
    comparison: {
      title: "Neuron vs. Glial Cell",
      leftLabel: "Neuron",
      rightLabel: "Glial Cell",
      rows: [
        { feature: "Primary Role", left: "Electrical & synaptic signal transmission", right: "Myelination, metabolic support & immune defense" },
        { feature: "Action Potentials", left: "Fires all-or-none spikes", right: "Non-spiking (calcium & homeostatic signaling)" },
        { feature: "Cell Division", left: "Mostly post-mitotic in adults", right: "Retains proliferative capacity" },
      ],
    },
  },
  {
    id: "mitochondrion",
    number: "05",
    name: "Mitochondrion",
    scientificName: "Bioenergetic Double-Membrane Organelle",
    category: "Bioenergetics",
    shortPrompt: "Examine oxidative phosphorylation and ATP synthesis.",
    accentHex: "#C28E54",
    modelAccuracyNote:
      "Cutaway educational model highlighting inner cristae folds, matrix, mtDNA ring, and ATP synthase complexes.",
    overview:
      "Mitochondria are semi-autonomous organelles descended from ancient endosymbiotic bacteria, housing the citric acid cycle, electron transport chain, and rotary ATP synthase motors.",
    functionSummary:
      "Couples electron transfer from NADH/FADH2 to proton pumping across the inner membrane, driving ATP production.",
    significanceSummary:
      "Supplies the majority of eukaryotic cellular ATP while also regulating apoptosis, calcium buffering, and metabolic signaling.",
    relatedConcepts: ["Oxidative Phosphorylation", "Chemiosmosis", "Cristae", "mtDNA", "ATP Synthase"],
    furtherReadingTags: ["Synthetic Bio", "Proteomics"],
    defaultCamera: [0, 1.0, 9.2],
    hotspots: [
      {
        id: "cristae",
        name: "Inner Membrane & Cristae",
        position: [0.3, 0.3, 0.65],
        cameraTarget: [0.2, 0.2, 0.2],
        cameraPos: [1.5, 1.6, 4.8],
        structure:
          "Deeply invaginated, cardiolipin-rich inner membrane folds impermeable to protons.",
        function:
          "Maximizes surface area for respiratory Complexes I–IV and traps the proton-motive force.",
        significance:
          "High-energy tissues such as cardiac muscle exhibit densely packed cristae to meet constant ATP demand.",
        relatedConcepts: ["Electron Transport Chain", "Proton Gradient", "Cardiolipin"],
      },
      {
        id: "atp-synthase",
        name: "ATP Synthase (F0F1 Complex)",
        position: [-1.1, 0.1, 0.6],
        cameraTarget: [-1.0, 0.1, 0.2],
        cameraPos: [-2.8, 1.2, 4.8],
        structure:
          "A nanometer-scale rotary turbine embedded in cristae tips composed of membrane F0 and catalytic F1 subunits.",
        function:
          "Harnesses downhill proton flow to mechanically rotate its central stalk and phosphorylate ADP into ATP.",
        significance:
          "One of nature's highest-efficiency molecular rotary motors, converting electrochemical potential into chemical bond energy.",
        relatedConcepts: ["Chemiosmotic Theory", "Rotary Catalysis", "Bioenergetics"],
      },
      {
        id: "mtdna",
        name: "Mitochondrial DNA (mtDNA)",
        position: [1.3, -0.2, 0.4],
        cameraTarget: [1.1, -0.1, 0.2],
        cameraPos: [3.2, 0.9, 4.8],
        structure:
          "Circular double-stranded genome located within the mitochondrial matrix (~16.5 kb in humans).",
        function:
          "Encodes core hydrophobic subunits of the oxidative phosphorylation machinery plus mitochondrial rRNAs and tRNAs.",
        significance:
          "Inherited maternally and serves as direct genomic evidence of endosymbiotic origin.",
        relatedConcepts: ["Endosymbiotic Theory", "Maternal Inheritance", "Mitochondrial Disease"],
      },
    ],
    quiz: {
      question: "What directly drives the mechanical rotation of ATP synthase during oxidative phosphorylation?",
      options: [
        "The electrochemical proton gradient (proton-motive force) across the inner membrane",
        "Direct hydrolysis of glucose inside the intermembrane space",
        "Passive diffusion of DNA across the outer membrane",
      ],
      correctIndex: 0,
      explanation:
        "Protons pumped into the intermembrane space flow back into the matrix through the F0 channel of ATP synthase, turning its rotor to drive ATP synthesis.",
    },
  },
  {
    id: "ribosome",
    number: "06",
    name: "Ribosome",
    scientificName: "Ribonucleoprotein Translation Complex",
    category: "Molecular Genetics",
    shortPrompt: "Watch genetic codons become growing polypeptide chains.",
    accentHex: "#B59C7A",
    modelAccuracyNote:
      "Simplified educational model of ribosomal subunits, mRNA channel, A/P/E tRNA sites, and nascent polypeptide exit.",
    overview:
      "The ribosome is a catalytic ribonucleoprotein machine (a ribozyme) that decodes messenger RNA triplets into precise amino acid sequences.",
    functionSummary:
      "Aligns mRNA codons with complementary tRNA anticodons and catalyzes peptide-bond formation in the peptidyl transferase center.",
    significanceSummary:
      "Bridges the nucleic acid world and the protein world across every living domain on Earth.",
    relatedConcepts: ["Translation", "Genetic Code", "tRNA", "Ribozyme", "Antibiotic Targets"],
    furtherReadingTags: ["Genetics", "Proteomics"],
    defaultCamera: [0, 0.6, 9.2],
    hotspots: [
      {
        id: "subunits",
        name: "Large & Small Subunits",
        position: [0, 0.9, 0.8],
        cameraTarget: [0, 0.6, 0],
        cameraPos: [2.2, 1.5, 5.2],
        structure:
          "Two unequal ribonucleoprotein assemblies (30S/50S in bacteria; 40S/60S in eukaryotes) composed primarily of rRNA.",
        function:
          "The small subunit decodes mRNA; the large subunit catalyzes peptide bond synthesis.",
        significance:
          "Structural differences between bacterial and eukaryotic ribosomes make bacterial ribosomes prime targets for selective antibiotics.",
        relatedConcepts: ["rRNA Catalysis", "70S vs 80S", "Translation Initiation"],
      },
      {
        id: "mrna-trna",
        name: "mRNA Channel & A/P/E Sites",
        position: [0.2, -0.35, 0.9],
        cameraTarget: [0.2, -0.3, 0],
        cameraPos: [0.5, -0.2, 5.2],
        structure:
          "Three sequential tRNA binding pockets—Aminoacyl (A), Peptidyl (P), and Exit (E)—straddling the mRNA groove.",
        function:
          "Steps the mRNA forward by exactly three nucleotides per cycle to maintain the reading frame.",
        significance:
          "Prevents frameshift errors and ensures high-fidelity protein synthesis.",
        relatedConcepts: ["Codon–Anticodon Pairing", "Reading Frame", "Elongation Factors"],
      },
    ],
    quiz: {
      question: "Which molecular component actually catalyzes peptide bond formation inside the ribosome's active site?",
      options: [
        "Ribosomal RNA (rRNA) — making the ribosome a ribozyme",
        "Messenger RNA (mRNA) directly",
        "Nuclear DNA polymerase",
      ],
      correctIndex: 0,
      explanation:
        "High-resolution crystallography proved that the peptidyl transferase center is composed entirely of rRNA, confirming that the ribosome is a catalytic RNA machine.",
    },
  },
  {
    id: "virus",
    number: "07",
    name: "Enveloped Virus",
    scientificName: "Spike-Bearing Enveloped RNA Virion (Educational Model)",
    category: "Virology",
    shortPrompt: "Inspect viral capsid geometry and host-cell entry proteins.",
    accentHex: "#C28E54",
    modelAccuracyNote:
      "Models an enveloped, spike-bearing RNA virus (e.g., coronavirus-like architecture). Lipid envelopes and trimeric spikes are specific to certain virus families—not universal to all viruses.",
    overview:
      "Viruses are acellular genetic packages that hijack host cellular machinery to replicate. Structural variation ranges from naked icosahedral capsids to lipid-enveloped virions decorated with fusion glycoproteins.",
    functionSummary:
      "Protects viral nucleic acid outside the host, recognizes specific host-cell surface receptors, and delivers the genome across host membranes.",
    significanceSummary:
      "Understanding viral surface architecture underpins structure-guided vaccine design, neutralizing antibodies, and viral gene-therapy vectors.",
    relatedConcepts: ["Capsid Symmetry", "Receptor Binding", "Viral Vectors", "mRNA Vaccines"],
    furtherReadingTags: ["Genetics", "Synthetic Bio"],
    defaultCamera: [0, 0.4, 9.2],
    hotspots: [
      {
        id: "spikes",
        name: "Surface Glycoprotein Spikes",
        position: [1.65, 1.35, 0.6],
        cameraTarget: [1.2, 1.0, 0.3],
        cameraPos: [4.2, 2.2, 4.8],
        structure:
          "Trimeric transmembrane glycoproteins projecting outward from the lipid envelope (specific to enveloped viruses such as coronaviruses and influenza).",
        function:
          "Binds host-cell entry receptors and undergoes conformational rearrangement to trigger membrane fusion.",
        significance:
          "Primary antigenic target of neutralizing antibodies and modern prefusion-stabilized vaccines.",
        relatedConcepts: ["Receptor-Binding Domain", "Membrane Fusion", "Neutralizing Antibodies"],
      },
      {
        id: "capsid-genome",
        name: "Capsid & Viral Genome",
        position: [0, 0, 0.6],
        cameraTarget: [0, 0, 0],
        cameraPos: [0.8, 0.6, 5.2],
        structure:
          "Geometric protein shell (icosahedral or helical) enclosing DNA or RNA genetic material.",
        function:
          "Shields the viral genome from environmental nucleases and mechanical shear between hosts.",
        significance:
          "Engineered non-pathogenic capsids (such as AAV and lentivirus) serve as core delivery vehicles in human gene therapy.",
        relatedConcepts: ["Icosahedral Symmetry", "AAV Gene Therapy", "Nucleocapsid"],
      },
    ],
    quiz: {
      question: "Are lipid envelopes and spike glycoproteins present on every type of virus?",
      options: [
        "No — many viruses (like bacteriophages and adenoviruses) are non-enveloped naked capsids",
        "Yes — every virus must possess a phospholipid envelope",
        "Only bacterial viruses have lipid envelopes",
      ],
      correctIndex: 0,
      explanation:
        "Viral architecture is highly diverse. While coronaviruses, HIV, and influenza are enveloped, adenoviruses, parvoviruses, and most bacteriophages rely on durable non-enveloped protein capsids.",
    },
  },
  {
    id: "chloroplast",
    number: "08",
    name: "Chloroplast",
    scientificName: "Photosynthetic Plastid Organelle",
    category: "Bioenergetics",
    shortPrompt: "Explore light harvesting, thylakoid grana, and carbon fixation.",
    accentHex: "#8AA89B",
    modelAccuracyNote:
      "Simplified educational cutaway showing double envelope, stacked thylakoid grana, stroma lamellae, and surrounding stroma.",
    overview:
      "Chloroplasts are double-membrane plastids in plants and algae that capture solar photons to split water, release molecular oxygen, and convert atmospheric CO2 into organic carbohydrates.",
    functionSummary:
      "Couples light-dependent electron transport in thylakoid membranes with Calvin-cycle carbon fixation in the stroma.",
    significanceSummary:
      "Sustains Earth's oxygenated atmosphere and forms the primary energetic foundation of terrestrial and aquatic food webs.",
    relatedConcepts: ["Photosystems I & II", "Calvin Cycle", "RuBisCO", "Carbon Fixation"],
    furtherReadingTags: ["Synthetic Bio", "Genetics"],
    defaultCamera: [0, 1.0, 9.2],
    hotspots: [
      {
        id: "grana",
        name: "Thylakoids & Grana Stacks",
        position: [-0.8, 0.25, 0.55],
        cameraTarget: [-0.6, 0.2, 0.2],
        cameraPos: [-2.6, 1.6, 4.8],
        structure:
          "Flattened photosynthetic membrane discs (thylakoids) arranged into tightly appressed stacks called grana.",
        function:
          "Houses chlorophyll, Photosystems I and II, and cytochrome complexes that generate ATP and NADPH from sunlight.",
        significance:
          "Stacking optimizes light capture and spatially segregates photosynthetic protein complexes.",
        relatedConcepts: ["Chlorophyll", "Light-Dependent Reactions", "Water Photolysis"],
      },
      {
        id: "stroma",
        name: "Stroma & Calvin Cycle",
        position: [1.15, -0.1, 0.5],
        cameraTarget: [0.9, -0.1, 0.2],
        cameraPos: [3.2, 1.2, 4.8],
        structure:
          "Enzyme-rich aqueous matrix surrounding the thylakoids, also containing circular chloroplast DNA and 70S ribosomes.",
        function:
          "Uses ATP and NADPH from the thylakoids to fix CO2 into glyceraldehyde-3-phosphate via RuBisCO and the Calvin cycle.",
        significance:
          "Target of agricultural biotechnology efforts to improve photosynthetic efficiency and drought resilience.",
        relatedConcepts: ["RuBisCO", "C3 & C4 Photosynthesis", "Crop Bioengineering"],
      },
    ],
    quiz: {
      question: "Where do the light-dependent reactions of photosynthesis take place inside the chloroplast?",
      options: [
        "Across the thylakoid membranes within grana",
        "On the outer chloroplast envelope only",
        "Exclusively inside the plant cell wall",
      ],
      correctIndex: 0,
      explanation:
        "Photosystems I & II, chlorophyll pigments, and photosynthetic ATP synthase are embedded directly in the thylakoid membranes, while the Calvin cycle occurs in the surrounding stroma.",
    },
  },
];

export function getSpecimenById(id: string | undefined | null): Specimen {
  return SPECIMENS.find((s) => s.id === id) ?? SPECIMENS[0];
}

export function resolveFeaturedSpecimen(config: Record<string, string>): Specimen {
  const mode = config.rotation_mode ?? "manual";
  if (mode === "daily") {
    const dayIndex = Math.floor(Date.now() / 86_400_000) % SPECIMENS.length;
    return SPECIMENS[dayIndex];
  }
  return getSpecimenById(config.featured_id);
}
