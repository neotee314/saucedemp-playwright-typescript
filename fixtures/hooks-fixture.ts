import {test as baseTest} from './common-fixture';


type HooksFixturesType = {
    gotoUrl:void,
    logout:void
}

baseTest.extend<HooksFixturesType>({
    gotoUrl:async({login},use)=>{
        await login.openLoginPage();
        await use();
    }
})