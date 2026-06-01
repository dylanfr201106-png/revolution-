let revolutionPressureMod = {
    enabled: true,
    countries: {}
};

function getCountryName(country) {
    return country.name || country.id || "Unknown Country";
}

function getCountryPopulation(country) {
    return country.population || country.pop || country.people || 0;
}

function getCountryMood(country) {
    return country.mood ?? country.happiness ?? country.publicMood ?? 0;
}

function setCountryMood(country, value) {
    if ("mood" in country) country.mood = value;
    else if ("happiness" in country) country.happiness = value;
    else if ("publicMood" in country) country.publicMood = value;
}

function isCountryInRevolution(country) {
    return Boolean(
        country.revolution ||
        country.inRevolution ||
        country.revolt ||
        country.rebellion ||
        country.civilWar ||
        country.inCivilWar
    );
}

function getCountriesList() {
    if (typeof countries !== "undefined") return countries;
    if (typeof nations !== "undefined") return nations;
    if (typeof towns !== "undefined") return towns;
    if (typeof civs !== "undefined") return civs;
    return [];
}

function updateRevolutionPressureCountries() {
    let list = getCountriesList()
        .filter(country => country && getCountryPopulation(country) > 0)
        .sort((a, b) => getCountryPopulation(b) - getCountryPopulation(a));

    list.forEach((country, index) => {
        let name = getCountryName(country);
        let interval = 15 + index;

        if (!revolutionPressureMod.countries[name]) {
            revolutionPressureMod.countries[name] = {
                timer: interval,
                interval: interval,
                active: false
            };
        }

        revolutionPressureMod.countries[name].interval = interval;
    });
}

function runRevolutionPressureModDay() {
    if (!revolutionPressureMod.enabled) return;

    updateRevolutionPressureCountries();

    let list = getCountriesList();

    list.forEach(country => {
        if (!country) return;

        let name = getCountryName(country);
        let data = revolutionPressureMod.countries[name];

        if (!data) return;

        data.timer--;

        if (data.timer <= 0) {
            let start = confirm(
                "Start revolution pressure in " +
                name +
                "?\n\nPopulation: " +
                getCountryPopulation(country) +
                "\nPrompt interval: every " +
                data.interval +
                " days\n\nThis will keep mood at -10 until a revolution starts."
            );

            if (start) {
                data.active = true;
                alert("Revolution pressure started in " + name + ".");
            }

            data.timer = data.interval;
        }

        if (data.active) {
            setCountryMood(country, -10);

            if (isCountryInRevolution(country)) {
                data.active = false;
                alert("A revolution has started in " + name + ". Revolution pressure stopped.");
            }
        }
    });
}

function toggleRevolutionPressureMod() {
    revolutionPressureMod.enabled = !revolutionPressureMod.enabled;

    alert(
        "Revolution Pressure Mod is now " +
        (revolutionPressureMod.enabled ? "enabled." : "disabled.")
    );
}

function stopAllRevolutionPressure() {
    Object.keys(revolutionPressureMod.countries).forEach(name => {
        revolutionPressureMod.countries[name].active = false;
    });

    alert("All revolution pressure has been stopped.");
}
