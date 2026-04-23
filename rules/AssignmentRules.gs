package rules.assignment

class ClaimAssignment {
  static function assign(claim : Claim) {
    // Logic: If estimated damage > $50,000, assign to High Value Team
    if (claim.PropertyDamage_Ext.Amount > 50000) {
      var complexGroup = gw.api.database.Query.make(Group).compare("Name", Equals, "Complex Claims Team").select().AtMostOneRow()
      claim.assignGroup(complexGroup)
    } 
    // Logic: Assign fire claims to a specific specialist
    else if (claim.LossCause == LossCause.TC_FIRE) {
      var fireExpert = gw.api.database.Query.make(User).compare("PublicID", Equals, "demo_sample:2").select().AtMostOneRow()
      claim.assignUserAndGroup(fireExpert, fireExpert.DefaultGroup)
    }
    else {
      // Default assignment to standard claims group
      claim.assign(claim.DefaultGroup, claim.DefaultUser)
    }
  }
}