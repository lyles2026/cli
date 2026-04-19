
import { checkbox } from '@inquirer/prompts'

export async function featurePrompts() {

         const features = await checkbox(
        {
            message: '请选择功能',
            choices: [
                { name: 'Typescript', value: 'typescript'},
                { name: 'ESLint', value: 'eslint'},
                { name: 'Prettier', value: 'prettier'},
                { name: 'Vue router', value: 'vue-router'},
                { name: 'Pinia', value: 'pinia'}
            ]
        }
    )
    return {
        features
    }
}