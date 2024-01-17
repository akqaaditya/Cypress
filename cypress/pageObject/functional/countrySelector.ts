const
countryarrow = '.iwc-icn-arrow-down.rcms_headermenu',
swisscountry = ".iwc-selector-list[data-country-code='CH']",
countrylangauge = "div[data-language-label='Select language'] li:nth-child(1)",
intcountry = ".iwc-selector-list[data-country-code='AD']",
currency = "span.iwc-currency-feild",
pdpprice = ".iwc-component.iwc-cx-product-info__subtitle.iwc-cx-product-info-price__title"



class countrySelector {

    getCountryDropDown = () =>{

        return cy.get(countryarrow)
    }

    getSwissCountry = () =>{
        return cy.get(swisscountry)

    }

    selectSwissLangauge =()=>{

        return cy.get(countrylangauge)

    }

    getIntCountry =() =>{

        return cy.get(intcountry)
    }

    getIcon=()=>{
     
        return cy.get(currency)

    }

    getPdpPrice = () =>{

        return cy.get(pdpprice)
    }


}
export default countrySelector