module.exports = function (api) {
    api.cache(true);

    const presets = ["@babel/preset-typescript", "@babel/preset-env", "@babel/preset-react"];
    return {
        presets,
        ignore: ["**/*.d.ts", "**/__tests__/**", "**/*.spec.*", "**/*.test.*", "**/*.stories.*", "**/__snapshots__/**"]
    };
}