
// 🧪 This function creates a custom test for form validation
export function firstUpperCase() {
    return {
        name: 'first-upper-case',  // 🏷️ A name for this test rule
        message: 'First letter should be on CAPS', // ⚠️ Error message if the test fails

        // ✅ This is the actual test function
        test: (value: string | undefined) => {

            // 🕵️ Check if there's a value and it's not empty
            if (value && value.length > 0) {

                // ✂️ Get the first letter of the text

                const firstLetter = value.substring(0, 1);

                // 🔠 Check if the first letter is uppercase

                return firstLetter === firstLetter.toUpperCase()
            }
            
            // ✅ If the value is empty or undefined, we let it pass (maybe another rule will check for required)

            return true;
        }
    }
}


export function noFutureDate() {
    return {
        name: 'no-future-date',  // 🏷️ A name for this test rule
        message: 'Date cannot be in the future', // ⚠️ Error message if the test fails

        // ✅ This is the actual test function
        test: (value: Date | undefined) => {

            // 🕵️ Check if there's a value and it's not empty
            if (value) {

                // 📅 Get today's date without time
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                // 🔍 Check if the provided date is in the future
                return value <= today;
            }

            // ✅ If the value is empty or undefined, we let it pass (maybe another rule will check for required)
            return true;
        }
    }
}