import type { NextConfig } from "next";


const {
  createVanillaExtractPlugin
} = require('@vanilla-extract/next-plugin');

const withVanillaExtract = createVanillaExtractPlugin({
    identifiers: ({ hash }: { hash: string }) => `prefix_${hash}`

});

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  /* config options here */

};


module.exports = withVanillaExtract(nextConfig);