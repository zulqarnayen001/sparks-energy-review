/* post-test bank (the client's 20 questions; shorter options where the storyboard gives them; fixed = options keep their order), written by tools/make_data.py */
window.POV_QUIZ = {
 "groups": [
  {
   "name": "Introduction and history",
   "draw": 1
  },
  {
   "name": "How electrosurgery works",
   "draw": 2
  },
  {
   "name": "Types of energy devices",
   "draw": 3
  },
  {
   "name": "Complications",
   "draw": 2
  },
  {
   "name": "Best nursing practices",
   "draw": 2
  }
 ],
 "pass": 8,
 "questions": [
  {
   "n": 1,
   "q": "Which of Dr. Halsted's principles of tissue management does this course align with most closely?",
   "opts": [
    "The 1st and 2nd principles",
    "The 2nd and 3rd principles",
    "The 4th and 5th principles",
    "The 6th and 7th principles"
   ],
   "ans": 1,
   "sb": "5.2",
   "g": 0,
   "short": true,
   "fixed": true
  },
  {
   "n": 2,
   "q": "Who performed the first surgery using electrosurgery on October 1, 1926, and whose device did he use?",
   "opts": [
    "Dr. William Halsted, using Dr. Cushing's device",
    "William T. Bovie, using Dr. Cushing's device",
    "Dr. Harvey Cushing, using Bovie's unit",
    "Dr. Harvey Cushing, using Dr. Halsted's ultrasonic device"
   ],
   "ans": 2,
   "sb": "5.4",
   "g": 0,
   "short": true,
   "fixed": false
  },
  {
   "n": 3,
   "q": "Before electrosurgery, procedures that opened the skull carried a 90% mortality rate. By the time Dr. Cushing retired in 1932, the rate had fallen to about:",
   "opts": [
    "50%",
    "30%",
    "20%",
    "10%"
   ],
   "ans": 3,
   "sb": "5.5",
   "g": 0,
   "short": false,
   "fixed": true
  },
  {
   "n": 4,
   "q": "Which three interacting properties of electricity affect the rise in tissue temperature?",
   "opts": [
    "Current, voltage, and resistance",
    "Current, frequency, and wattage",
    "Power, waveform, and frequency",
    "Voltage, wavelength, and conductivity"
   ],
   "ans": 0,
   "sb": "5.7",
   "g": 1,
   "short": true,
   "fixed": false
  },
  {
   "n": 5,
   "q": "Which current is used to coagulate tissue and seal blood vessels?",
   "opts": [
    "Continuous, low-voltage current concentrated in a very small area",
    "Continuous, high-voltage current concentrated in a very small area",
    "Interrupted, high-voltage current dispersed over a large surface area",
    "Interrupted, low-voltage current concentrated in a very small area"
   ],
   "ans": 2,
   "sb": "5.10",
   "g": 1,
   "short": false,
   "fixed": false
  },
  {
   "n": 6,
   "q": "What is the purpose of \"blend\" modes on an electrosurgical unit?",
   "opts": [
    "They blend cutting and coagulation currents",
    "They remove the need for a return electrode",
    "They convert electrical energy to ultrasonic energy",
    "They lower the generator frequency to 60 Hz"
   ],
   "ans": 0,
   "sb": "5.10",
   "g": 1,
   "short": true,
   "fixed": false
  },
  {
   "n": 7,
   "q": "In monopolar electrosurgery, how does current return to the generator?",
   "opts": [
    "Through the opposing tine of the same instrument",
    "Through the patient to a dispersive electrode",
    "Through a second active electrode in the pencil",
    "Through the foot pedal cable"
   ],
   "ans": 1,
   "sb": "5.15",
   "g": 1,
   "short": true,
   "fixed": false
  },
  {
   "n": 8,
   "q": "How does high-frequency electromagnetic energy generate heat in tissue during electrosurgery?",
   "opts": [
    "It is converted within cells first to kinetic energy, then to thermal energy",
    "It is converted within cells first to chemical energy, then to kinetic energy",
    "It stimulates muscles and nerves, which then produce heat",
    "It is converted directly to ultrasonic vibration at the electrode tip"
   ],
   "ans": 0,
   "sb": "5.9",
   "g": 1,
   "short": false,
   "fixed": false
  },
  {
   "n": 9,
   "q": "Which statement about bipolar electrosurgery is correct?",
   "opts": [
    "It needs a return electrode placed on the patient",
    "Current flows only through the tissue between the two tips",
    "It uses lower current and higher voltage than monopolar",
    "Current returns to the generator through the ground"
   ],
   "ans": 1,
   "sb": "5.17",
   "g": 2,
   "short": true,
   "fixed": false
  },
  {
   "n": 10,
   "q": "How do advanced bipolar devices differ from traditional bipolar devices?",
   "opts": [
    "They seal vessels only up to 2 mm and need a separate cutting tool",
    "They vibrate the blade using a piezoelectric crystal",
    "They pass current through the patient to a return pad",
    "They add compression and sense impedance to seal vessels up to 7 mm"
   ],
   "ans": 3,
   "sb": "5.20",
   "g": 2,
   "short": true,
   "fixed": false
  },
  {
   "n": 11,
   "q": "What is the vessel-sealing capability of ultrasonic energy devices?",
   "opts": [
    "Standard devices up to 5 mm; advanced models up to and including 7 mm",
    "Standard devices up to 3 mm; advanced models up to 5 mm",
    "Only vessels larger than 5 mm in diameter",
    "Standard and advanced models both up to 10 mm"
   ],
   "ans": 0,
   "sb": "5.25",
   "g": 2,
   "short": true,
   "fixed": false
  },
  {
   "n": 12,
   "q": "How do ultrasonic energy devices separate and coagulate tissue?",
   "opts": [
    "A vibrating blade creates frictional heat that denatures protein",
    "Current passes through the patient to a return electrode",
    "The blade is heated until red-hot to burn through tissue",
    "A laser beam vaporizes the tissue at the tip"
   ],
   "ans": 0,
   "sb": "5.23",
   "g": 2,
   "short": true,
   "fixed": false
  },
  {
   "n": 13,
   "q": "Why can traditional monopolar and bipolar devices put delicate adjacent structures, such as the bowel or ureters, at risk?",
   "opts": [
    "They work at low temperatures that affect only the point of contact",
    "They return current through the pad at a lower concentration",
    "They generate high temperatures, and the heat can spread sideways",
    "They create electromagnetic interference that damages nearby organs"
   ],
   "ans": 2,
   "sb": "5.29",
   "g": 3,
   "short": true,
   "fixed": false
  },
  {
   "n": 14,
   "q": "Which measures help prevent stray current injuries and alternate-site burns?",
   "opts": [
    "Insulation checks and active electrode monitoring",
    "Using the highest power setting to shorten activation time",
    "Removing the dispersive return pad to reduce current paths",
    "Inspecting the skin only after the procedure is finished"
   ],
   "ans": 0,
   "sb": "5.30",
   "g": 3,
   "short": true,
   "fixed": false
  },
  {
   "n": 15,
   "q": "Which precautions help reduce the risk of an operating room fire when an active electrode is used?",
   "opts": [
    "Raise oxygen levels, drape early and rest the electrode on the drapes",
    "Let prep dry, raise oxygen levels and rest the electrode on the drapes",
    "Control oxygen, drape while prep is wet and holster the electrode",
    "Control oxygen, let prep dry and holster the electrode"
   ],
   "ans": 3,
   "sb": "5.32",
   "g": 3,
   "short": true,
   "fixed": false
  },
  {
   "n": 16,
   "q": "What are the risks of surgical smoke produced by electrosurgery, and how are they managed?",
   "opts": [
    "It is harmless to staff, so evacuation is optional",
    "It blocks the view and harms staff, so local evacuation is used",
    "It affects only the patient's skin, so the room is cooled",
    "It matters only in open surgery, so power settings are raised"
   ],
   "ans": 1,
   "sb": "5.33",
   "g": 3,
   "short": true,
   "fixed": false
  },
  {
   "n": 17,
   "q": "Which measures help prevent electromagnetic interference with implanted electronic devices such as pacemakers, ICDs, or neurostimulators?",
   "opts": [
    "Raise the power setting to finish the case faster",
    "Place the return pad directly over the implanted device",
    "Skip the preoperative check if the patient has no symptoms",
    "Check the device before surgery and keep current paths away from it"
   ],
   "ans": 3,
   "sb": "5.31",
   "g": 3,
   "short": true,
   "fixed": false
  },
  {
   "n": 18,
   "q": "Which set of actions is recommended in the preoperative phase, before the patient enters the room?",
   "opts": [
    "Use any compatible-looking handpiece, and run the self-test only if an alarm sounds",
    "Confirm the software matches the handpiece, run the self-test and inspect the device",
    "Run the self-test after draping, and inspect the device on the sterile field",
    "Skip the self-test and inspection if the device worked in the previous case"
   ],
   "ans": 1,
   "sb": "5.36",
   "g": 4,
   "short": true,
   "fixed": false
  },
  {
   "n": 19,
   "q": "Which intraoperative practice is recommended for the perioperative nurse?",
   "opts": [
    "Rest idle devices on the patient's drapes so they are easy to reach",
    "Touch vital structures with the blade right after activation to check hemostasis",
    "Turn off smoke evacuation while the blade cools to reduce noise",
    "Keep smoke evacuation close, holster idle devices and warn about nearby metal"
   ],
   "ans": 3,
   "sb": "5.37",
   "g": 4,
   "short": true,
   "fixed": false
  },
  {
   "n": 20,
   "q": "Which actions are recommended in the postoperative phase?",
   "opts": [
    "Check the tip only if the surgeon reports a problem",
    "Inspect the skin only if the patient complains",
    "Check the tip is intact, assess the skin and document settings",
    "Remove the pad, then document only the surgeon's name"
   ],
   "ans": 2,
   "sb": "5.38",
   "g": 4,
   "short": true,
   "fixed": false
  }
 ]
};
