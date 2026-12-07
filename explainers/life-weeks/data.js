// Made by R/build-week07-life.R. Do not edit by hand.
// years, monthsPerYear, weeksPerYear, defaultAge: choices, set in the script.
// e0: period life expectancy at birth, the Netherlands, 2025 (all = women and men together).
//     Statistics Netherlands (CBS), StatLine 37360ned, CC BY 4.0, via data/raw/cbs-life-tables-nl.csv.
// course: from schedule.yml. weeks = weeks with a lecture; first/last = first and last teaching day;
//     lecture = the last lecture; lectureMinutes from the lecture slot; weekMinutes = 7 x 24 x 60.
// milestones: ages in years from data/raw/nl-life-milestones.csv (sources and licences per row there).
//     childLeaves = firstChild + leavingHome, two averages added.
const LIFE_DATA = {
"years":90,"monthsPerYear":12,"weeksPerYear":52,"defaultAge":21,
"e0":{"year":2025,"women":83.46,"men":80.67,"all":82.08},
"table":"37360ned","licence":"CC BY 4.0","source":"Statistics Netherlands (CBS), StatLine 37360ned",
"course":{"weeks":7,"first":"2026-10-27","firstLabel":"27 October","last":"2026-12-10","lastLabel":"10 December","lecture":"2026-12-08","lectureLabel":"8 December","lectureMinutes":105,"weekMinutes":10080}
,"milestones":{"firstMarriageWomen":33.00,"firstMarriageMen":35.10,"firstChild":30.50,"leavingHome":23.40,"childLeaves":53.90,"statePension":67,"voting":18,"drivingTest":17,"drivingAlone":18,"year":2025,"legalYear":2026,"sources":"CBS StatLine 37772ned; CBS StatLine 85722NED; Eurostat yth_demo_030; Rijksoverheid; Kiesraad"}
};
