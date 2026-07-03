<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vehicule;
use Illuminate\Http\Request;

class VehiculeController extends Controller
{
    public function index()
    {
        return Vehicule::latest()->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'immatriculation' => 'required|string|unique:vehicules',
            'marque' => 'required|string',
            'modele' => 'required|string',
            'kilometrage' => 'nullable|integer',
        ]);

        return Vehicule::create($data);
    }

    public function update(Request $request, Vehicule $vehicule)
    {
        $data = $request->validate([
            'immatriculation' => 'required|string|unique:vehicules,immatriculation,' . $vehicule->id,
            'marque' => 'required|string',
            'modele' => 'required|string',
            'kilometrage' => 'nullable|integer',
        ]);

        $vehicule->update($data);

        return $vehicule;
    }


    public function destroy(Vehicule $vehicule)
    {
        $vehicule->delete();
        return response()->json(['message' => 'Vehicule supprimé avec succes']);
    }
}