// PicoSpace Gallery core utility — pure, unit-tested.
// Alveolar gas PAO2 = FiO2*(Patm-PH2O) - PaCO2/R; A-a gradient PAO2-PaO2.
export const alveolarO2=(fio2,patm,ph2o,paco2,r=0.8)=>fio2*(patm-ph2o)-paco2/r;
export const aaGradient=(pao2Alveolar,pao2Arterial)=>pao2Alveolar-pao2Arterial;
