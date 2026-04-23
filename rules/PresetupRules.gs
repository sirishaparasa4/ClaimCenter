package rules.presetup

class ClaimPreSetup {
  static function execute(claim : Claim) {
    // Defaulting Segment to 'Home' based on Policy Type
    if (claim.Policy.PolicyType == PolicyType.TC_HOMEOWNERS) {
      claim.Segment = ClaimSegment.TC_HOME_MODERATE
    }
    
    // Setting default report date as current date
    if (claim.ReportedDate == null) {
      claim.ReportedDate = gw.api.util.DateUtil.currentDate()
    }
  }
}