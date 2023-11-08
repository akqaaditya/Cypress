const
searchIcon = "//span[@class='iwc-icn-search']",
preFilter = "button[data-facet='dial-color,ARDOISE']",
applyidFilter = "//button[aria-label=Grey]",
result = "div[id='content'] li:nth-child(1)",
ExploreCollection = "//button[@data-tag-id='ocp:iwc/CollectionProductLine/COLL_PILOTS_WATCH']",
filterSelected = "#remove-filters-undefined",
searchInput = "#search-input",
searchCta = "button[type='submit']"

class elasticSearch {

getSearchIcon = () => {

    return cy.xpath(searchIcon)
    
}
clickPrefilter = () => {

return cy.get(preFilter);

};

getAppliedfilter = () => {

    return applyidFilter

}
getResult = () => {

    return result
      
}
getExploreCollection = () => {

    return cy.xpath(ExploreCollection)
      
}
getFilterApplied = () => {

    return filterSelected
      
}
getsearchInput = () => {

    return cy.get(searchInput)
      
}
getsearchCta = () => {

    return cy.get(searchCta)

}

}
export default elasticSearch