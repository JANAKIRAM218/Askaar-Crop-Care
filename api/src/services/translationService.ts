// Translation features have been disabled.
export const translationService = {
    translateText: async (text: string, targetLangs: string[]) => {
        return {};
    },
    translateContentFields: async (data: any, fields: string[]) => {
        return data;
    }
};
