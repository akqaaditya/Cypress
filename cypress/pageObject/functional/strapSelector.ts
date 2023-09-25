const
 strapinput = "#iwc-strap-search__input",
 strapsubmit = "button[aria-label='Find Watch'][type='submit']",
 strapresultdev = ".iwc-strap-search__results-list js-strap-search-results-lis",
 prodclick = "a[title='IWIW356501 - Portofino A, by Bernhard'] figure[role='group']",
 typeselect = "//a[contains(@data-accessory-type,'pin')]",
 straptypeselect = 'a[data-accessory-title="PIN BUCKLE & BUTTERFLY"]',
 selectstrap = "ul.iwc-ss-list .iwc-ss-result-product[data-ref=IWE06730]",
 strapaddtobag = "div[class='base-checkout-addtocart base-component iwc-show'] button[name=':op']",
 resultpresent = ".iwc-strap-search__product.js-strap-search-product[data-product-ref*='IW356501']",
 collection = "figure[aria-label='PORTOFINO'] div[class='iwc-product-title']"

class strapSelector {

enterKeyword = () =>{

   return  cy.get(strapinput)
}
 submitSearch = () =>{

    return cy.get(strapsubmit)
 }
 selectRefference = () =>{

    return cy.get(prodclick)
 }
 selectProductLink = () =>{

   return prodclick
}
 selectbuckletype = () =>{

    return cy.get(straptypeselect)
 }
 selectStrap = () =>{

    return cy.get(selectstrap)
 }
 addtobag = () =>{

    return cy.get(strapaddtobag)
 }
 verifyresult = () =>{

    return resultpresent
 }
 clickcollection = () =>{
 return cy.get(collection)

 }

}

export default strapSelector