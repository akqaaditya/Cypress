const
referenceNumber = "//h2[contains(text(),'IW371614')]",
addtoBagCTA = "//button[normalize-space()='Add to bag']",
callToBuyCta = "//button[contains(text(),'Call to buy')]",
ctqLink = ".icon.calendar.iwc-icn-calendarv2",
storeLink = ".icon.pin.iwc-icn-pinv2",
callToenquire = "//button[contains(text(),'call to enquire')]",
sustainbility = ".iwc-cx-product-info-sustainability",
caseDetail = ".iwc-product-information-details.expanded",
sizeGuide = ".iwc-cx-product-info__link.js-product-info-size",
watchDetails = "#iwc-features",
careWatchHeading = ".iwc-cx-pdp-tutorial-section__heading",
exclusiveService = ".iwc-ex-service__title",
movement = "//span[contains(text(),'Movement')]",
movementdetails = ".iwc-product-information-details.expanded"





class ProductDeatils {

    getReferenceNumber=()=>{

        return referenceNumber

    }

    findGuide=()=>{
        return sizeGuide
    
    }

    findBtqAppointment=()=>{
        return ctqLink

    }

    findCallToEnquiry=()=>{
        return callToenquire
    }

    findSustaibility=()=>{
        return sustainbility

    }
    findWatchDeatils=()=>{
        return watchDetails
    }

    findcalltoBuy=()=>{
    
        return callToBuyCta

    }

    findAddToBAg=()=>{
    
        return addtoBagCTA

    }
    findStoreLink=()=>{
    
        return storeLink

    }
    findCaseDetails=()=>{
    
        return storeLink

    }
    findcareWatch=()=>{
    
        return careWatchHeading

    }

    findCaseDetail=()=>{

        return caseDetail
    }
    
    selectMovement=()=>{

       return cy.xpath(movement)
    }

    findMovment=()=>{

        return movementdetails
    }

}

export default ProductDeatils